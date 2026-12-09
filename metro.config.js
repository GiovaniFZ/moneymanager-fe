// Learn more https://docs.expo.io/guides/customizing-metro
import { dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
import { getDefaultConfig } from 'expo/metro-config';
import { withNativewind } from 'nativewind/metro';

/** @type {import('expo/metro-config').MetroConfig} */
const config = getDefaultConfig(dirname(fileURLToPath(import.meta.url)));

export default withNativewind(config);
