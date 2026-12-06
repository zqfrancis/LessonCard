"use strict";
/* Lesson Card Worker：只放行首页，其他路径一律 404。
   没有后端、没有登录，填的内容只存在访客自己的浏览器里；
   PDF 生成用 cdnjs 的 html2pdf.js。 */
var PUBLIC_PATHS = { "/": true, "/index.html": true };

export default {
  async fetch(request, env) {
    var url = new URL(request.url);
    var p = url.pathname;
    if (p.length > 1 && p.endsWith("/")) p = p.slice(0, -1);
    if (!PUBLIC_PATHS[p]) return new Response("Not found", { status: 404 });
    return env.ASSETS.fetch(request);
  }
};
