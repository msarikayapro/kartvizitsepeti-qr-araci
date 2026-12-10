const fs=require('fs'),nm=process.env.NODE_MODULES||'';
const {minify}=require(nm+'terser'),csso=require(nm+'csso');
let lib=fs.readFileSync('src/qrcode-generator.js','utf8');lib=lib.slice(0,lib.lastIndexOf('(function (factory)'));
const css=csso.minify(fs.readFileSync('src/style.css','utf8')).css;
const src='(function(){'+lib+'\nwindow.KQR_LIB=qrcode;})();\n(function(){if(!document.getElementById("kqr-css")){var a=document.createElement("style");a.id="kqr-css";a.textContent='+JSON.stringify(css)+';document.head.appendChild(a)}})();\n'+fs.readFileSync('src/app.js','utf8');
minify(src,{compress:true,mangle:true,format:{comments:false}}).then(r=>{fs.writeFileSync('dist/kqr.min.js','/*! Kartvizit Sepeti QR Kod Aracı v1.0.0 · MIT · https://github.com/msarikayapro/kartvizitsepeti-qr-araci · İçerir: qrcode-generator (c) Kazuhiko Arase, MIT */\n'+r.code+'\n');console.log(fs.statSync('dist/kqr.min.js').size)});
