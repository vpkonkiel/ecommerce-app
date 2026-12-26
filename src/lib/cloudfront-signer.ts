import { getSignedUrl } from "@aws-sdk/cloudfront-signer";
import { io } from "next/cache";

export async function getSignedCloudFrontUrl(key: string): Promise<string> {
  await io();

  return getSignedUrl({
    url: `https://${process.env.CLOUDFRONT_DOMAIN}/${key}`,
    keyPairId: process.env.CLOUDFRONT_KEY_PAIR_ID!,
    privateKey: process.env.CLOUDFRONT_PRIVATE_KEY!,
    dateLessThan: new Date(Date.now() + 5 * 60 * 1000).toISOString(), // 5 minutes
  });
}