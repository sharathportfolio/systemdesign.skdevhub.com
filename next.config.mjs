/** @type {import('next').NextConfig} */
const basePath=process.env.NEXT_PUBLIC_BASE_PATH||'';
if(basePath && (!basePath.startsWith('/')||basePath.endsWith('/')))throw Error('NEXT_PUBLIC_BASE_PATH must begin with / and have no trailing slash');
export default {output:'export',basePath,trailingSlash:true,images:{unoptimized:true},poweredByHeader:false,reactStrictMode:true};
