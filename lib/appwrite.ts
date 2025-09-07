import * as Linking from "expo-linking";
import { openAuthSessionAsync } from "expo-web-browser";
import {
  Account,
  Avatars,
  Client,
  Databases,
  OAuthProvider,
  Query,
  Storage,
  TablesDB,
} from "react-native-appwrite";

export const config = {
  endpoint: process.env.EXPO_PUBLIC_APPWRITE_ENDPOINT,
  projectId: process.env.EXPO_PUBLIC_APPWRITE_PROJECT_ID,
  bucketId: process.env.EXPO_PUBLIC_APPWRITE_BUCKET_ID,
  databaseId: process.env.EXPO_PUBLIC_APPWRITE_DATABASE_ID,
  agentsTableId: process.env.EXPO_PUBLIC_APPWRITE_AGENTS_TABLE_ID,
  galleriesTableId: process.env.EXPO_PUBLIC_APPWRITE_GALLERIES_TABLE_ID,
  reviewsTableId: process.env.EXPO_PUBLIC_APPWRITE_REVIEWS_TABLE_ID,
  propertiesTableId: process.env.EXPO_PUBLIC_APPWRITE_PROPERTIES_TABLE_ID,
};

export const client = new Client();
client.setEndpoint(config.endpoint!).setProject(config.projectId!);

export const avatar = new Avatars(client);
export const account = new Account(client);
export const databases = new Databases(client);
export const storage = new Storage(client);
export const tables = new TablesDB(client);

export async function login() {
  try {
    const redirectUri = Linking.createURL("auth-guard");

    const response = account.createOAuth2Token({
      provider: OAuthProvider.Google,
      success: redirectUri,
      failure: redirectUri,
      scopes: ["email", "profile"],
    });
    if (!response)
      throw new Error("Create OAuth2 token failed, Please try again later.");

    const browserResult = await openAuthSessionAsync(
      response.toString(),
      redirectUri
    );
    if (browserResult.type !== "success")
      throw new Error("OAuth flow was cancelled or failed");

    const url = new URL(browserResult.url);
    const secret = url.searchParams.get("secret");
    const userId = url.searchParams.get("userId");
    if (!secret || !userId) throw new Error("Create OAuth2 token failed");

    const session = await account.createSession({
      userId,
      secret,
    });
    if (!session) throw new Error("Failed to create session");

    return true;
  } catch (error) {
    console.error("Login failed:", error);
    return false;
  }
}

export async function logout() {
  try {
    const result = await account.deleteSession({
      sessionId: "current",
    });
    return result;
  } catch (error) {
    console.error(error);
    return false;
  }
}

export async function getCurrentUser() {
  try {
    const result = await account.get();
    if (result.$id) {
      let userAvatar: string | null = null;

      if (result.prefs?.avatarFileId) {
        try {
          await storage.getFile({
            bucketId: config.bucketId!,
            fileId: result.prefs.avatarFileId,
          });

          userAvatar = storage
            .getFileViewURL(config.bucketId!, result.prefs.avatarFileId)
            .toString();
        } catch {
          userAvatar = avatar.getInitialsURL(result.name).toString();

          await account.updatePrefs({
            prefs: { avatarFileId: null },
          });
        }
      } else {
        userAvatar = avatar.getInitialsURL(result.name).toString();
      }

      return {
        ...result,
        avatar: userAvatar,
      };
    }

    return null;
  } catch (error) {
    console.error(error);
    return null;
  }
}

export async function getLatestProperties(limit: number) {
  try {
    const result = await tables.listRows({
      databaseId: config.databaseId!,
      tableId: config.propertiesTableId!,
      queries: [Query.orderAsc("$createdAt"), Query.limit(limit)],
    });

    return result.rows;
  } catch (error) {
    console.error(error);
    return [];
  }
}

export async function getProperties({
  filter,
  query,
  limit,
}: {
  filter: string | undefined;
  query: string | undefined;
  limit: number;
}) {
  try {
    const buildQuery = [Query.orderDesc("$createdAt")];

    if (filter && filter !== "All")
      buildQuery.push(Query.equal("type", filter));

    if (query)
      buildQuery.push(
        Query.or([
          Query.search("name", query),
          Query.search("address", query),
          Query.search("type", query),
        ])
      );

    if (limit) buildQuery.push(Query.limit(limit));

    const result = await tables.listRows({
      databaseId: config.databaseId!,
      tableId: config.propertiesTableId!,
      queries: buildQuery,
    });

    return result.rows;
  } catch (error) {
    console.error(error);
    return [];
  }
}

export async function getPropertyById({ id }: { id: string }): Promise<any> {
  try {
    const property = await tables.getRow({
      databaseId: config.databaseId!,
      tableId: config.propertiesTableId!,
      rowId: id,
    });

    const agent = await tables.getRow({
      databaseId: config.databaseId!,
      tableId: config.agentsTableId!,
      rowId: property.agent,
    });

    const reviewsList = await tables.listRows({
      databaseId: config.databaseId!,
      tableId: config.reviewsTableId!,
      queries: [Query.equal("property", property.$id)],
    });

    const galleriesList = await tables.listRows({
      databaseId: config.databaseId!,
      tableId: config.galleriesTableId!,
      queries: [Query.equal("property", property.$id)],
    });

    return {
      ...property,
      agent,
      reviews: reviewsList.rows,
      gallery: galleriesList.rows,
    };
  } catch (error) {
    console.error(error);
    return null;
  }
}
