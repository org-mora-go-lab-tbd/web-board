import type { OAuthProvider } from "./oauth-provider";

type KakaoUser = {
  id?: number | string;
  properties?: { nickname?: string };
  kakao_account?: {
    email?: string;
    is_email_verified?: boolean;
    profile?: { nickname?: string };
  };
};

// https://developers.kakao.com/docs/latest/ko/kakaologin/rest-api
export function kakaoProvider(): OAuthProvider {
  const env = process.env;
  const broker = env.API_AUTH_URL
    ? new URL("/api/broker/web-board/", env.API_AUTH_URL)
    : null;
  return {
    id: "kakao",
    clientId: broker && env.API_AUTH_SECRET ? "web-board" : "",
    clientSecret: env.API_AUTH_SECRET ?? "",
    authorizeUrl: broker ? new URL("authorize", broker).href : "",
    tokenUrl: broker ? new URL("token", broker).href : "",
    userInfoUrl: broker ? new URL("userinfo", broker).href : "",
    authorizeParams: {},
    parseProfile: (json) => {
      const user = json as KakaoUser;
      const account = user.kakao_account;
      return {
        id: String(user.id ?? ""),
        nickname: account?.profile?.nickname ?? user.properties?.nickname ?? "",
        email:
          account?.email && account.is_email_verified !== false
            ? account.email
            : null,
      };
    },
  };
}
