var CryptoJS = require("https://fastly.jsdelivr.net/gh/donwinn/win@main/shadow/CryptoJS4.2.0.js");
if(CryptoJS) {
    console.log("CryptoJS loaded successfully.");
    console.log("CryptoJS version:", CryptoJS.version);
    $notification.post("调试通知", "脚本状态", "CryptoJS加载成功！");
}else {
    console.error("Failed to load CryptoJS.");
    $notification.post("调试通知", "脚本状态", "CryptoJS加载失败！");
}
// $notification.post("调试通知", "脚本状态", "脚本已执行完成！");
