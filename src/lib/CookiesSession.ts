"use server";

// import { AES, HmacSHA512, enc } from "crypto-js";
import { cookies } from "next/headers";

const secretKey = process.env.NEXT_PUBLIC_SECRET_KEY!;

function randomChar(length: number) {
  let result = "";
  const characters =
    "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789";
  const charactersLength = characters.length;
  let counter = 0;
  while (counter < length) {
    result += characters.charAt(Math.floor(Math.random() * charactersLength));
    counter += 1;
  }
  return result;
}

// const encryptKey = (val: string) => {
//   let ciphertext = HmacSHA512(val, secretKey);
//   return ciphertext.toString();
// };

// function encryptChar(val: string) {
//   let ciphertext = AES.encrypt(val, secretKey).toString();
//   let encode = randomChar(30) + ciphertext;
//   return encode;
// }

// function decryptChar(val: string) {
//   let ciphertext = val.substring(30);
//   let bytes = AES.decrypt(ciphertext, secretKey);
//   let decode = bytes.toString(enc.Utf8);
//   return decode;
// }

// async function setSessionData(key: string, value: string) {
//   let encodeString = encryptChar(value);
//   let encodekey = encryptKey(key);

//   const oneDay = 24 * 60 * 60 * 1000; // expired cookies
//   (await cookies()).set(encodekey.toString(), encodeString.toString(), {
//     httpOnly: true,
//     secure: process.env.NEXT_PUBLIC_NODE_ENV === "production",
//     maxAge: oneDay,
//     path: "/",
//   });
// }

async function setSessionData(key: string, value: string) {
  const oneDay = 24 * 60 * 60 * 1000; // expired cookies
  (await cookies()).set(key, value, {
    httpOnly: true,
    secure: process.env.NEXT_PUBLIC_NODE_ENV === "production",
    maxAge: oneDay,
    path: "/",
  });
}

async function getSessionData(key: string) {
  let plaintext = (await cookies()).get(key)?.value;
  let decodeString = plaintext;
  return decodeString;
}

// async function getSessionData(key: string) {
//   let encodekey = encryptKey(key);
//   let plaintext = (await cookies()).get(encodekey)?.value;
//   let decodeString = plaintext && decryptChar(plaintext);
//   return decodeString;
// }

// export async function setEncodeJsonServer(path: string) {
//   const json = AES.encrypt(JSON.stringify(path), secretKey).toString();
//   return enc.Base64.stringify(enc.Latin1.parse(json));
// }

// export async function getDecodeJsonServer(encodePath: string) {
//   const decodePath = decodeURIComponent(encodePath);

//   const data = enc.Base64.parse(decodePath.toString()).toString(enc.Latin1);
//   const bytes = AES.decrypt(data, secretKey).toString(enc.Utf8);
//   return JSON.parse(bytes);
// }

// export async function setIsLogin(val: string) {
//   await setSessionData("islogin", val);
// }

// export async function getIsLogin() {
//   return await getSessionData("islogin");
// }

// export async function setToken(val: string) {
//   await setSessionData("token", val);
// }

// export async function getToken() {
//   return await getSessionData("token");
// }

// export async function getKeyIsLogin() {
//   let encodekeyIslogin = encryptKey("islogin");
//   return encodekeyIslogin;
// }

// export async function setShowFiturOrder(val: string) {
//   await setSessionData("fiturorder", val);
// }

// export async function setRoleUser(val: string) {
//   await setSessionData("role", val);
// }

// export async function getRoleUser() {
//   return await getSessionData("role");
// }

// export async function getShowFitur() {
//   return await getSessionData("fitur");
// }

// export async function setShowFitur(val: string) {
//   await setSessionData("fitur", val);
// }

// export async function getShowFiturOrder() {
//   return await getSessionData("fiturorder");
// }

// export async function setShowFiturReport(val: string) {
//   await setSessionData("fiturreport", val);
// }

// export async function getShowFiturReport() {
//   return await getSessionData("fiturreport");
// }

// export async function setShowFiturRequest(val: string) {
//   await setSessionData("fiturrequest", val);
// }

// export async function getShowFiturRequest() {
//   return await getSessionData("fiturrequest");
// }

// export async function setShowFiturVendor(val: string) {
//   await setSessionData("fiturvendor", val);
// }

// export async function getShowFiturVendor() {
//   return await getSessionData("fiturvendor");
// }

// export async function setShowFiturProcedure(val: string) {
//   await setSessionData("fiturprocedure", val);
// }

// export async function getShowFiturProcedure() {
//   return await getSessionData("fiturprocedure");
// }

// export async function setShowFiturTeamUser(val: string) {
//   await setSessionData("fiturteamuser", val);
// }

// export async function getShowFiturTeamUser() {
//   return await getSessionData("fiturteamuser");
// }

export async function setThemeMode(val: string) {
  await setSessionData("thememode", val);
}

export async function getThemeMode() {
  return await getSessionData("thememode");
}

export async function setThemeColor(val: string) {
  await setSessionData("themecolor", val);
}

export async function getThemeColor() {
  return await getSessionData("themecolor");
}

export async function clearSession() {
  //   await setIsLogin("signout");
  //   let encodekeyToken = encryptKey("token");
  //   let encodekeyIslogin = encryptKey("islogin");
  (await cookies()).delete("token");
  (await cookies()).delete("islogin");
}

export async function setStatusCode() {
  return (await cookies()).set("statuscode", "401");
}
