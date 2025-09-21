/**
 * Module:期中测
 * Description:1) 加载后显示文本“请随我进入”（START_TEXT）
 *                字体大小为START_FONT_HEIGHT，线宽为TEXT_LINE_WIDTH，用图案（PATTERN_IMAGE）填充文本的描边，
 *                要求canvas的背景填充样式为线性渐变对象，从左至右渐变式样，
 *                渐变开始颜色为OUTTER_COLOR，中部颜色为INNER_COLOR，尾部颜色和开始颜色相同；
 * 
 *             2）单击canvas后，canvas出现逐渐变大的扇形，以图案（PATTERN_IMAGE）填充，
 *                圆的半径从START_RADIUS开始，每次增加RADIUS_STEP，直到扇形角度达到360度后结束动画，
 *                动画间隔为INTERVAL；
 * 
 *             3）旋转动画结束后，显示指定描边色（STROKE_COLOR）绘制的文本“向往的地方”（END_TEXT）；
 *                以及指定阴影色（SHADOW_COLOR）绘制的文本“向往的地方”（END_TEXT），注意文字方向是正文的镜像
 *             
 *           【注意】canvas宽度为W，高度为H，运行效果可参考 demo；functions.js中的函数可借用，也可自行编写代码实现效果
 * 
 * 请按要求修改版权信息：
 * Author:周 三 班-沈万婷
 * Build-Date:2024-10-23
 * 
 */


// ..................变量声明区...................  
var canvas, context; // 请在scene0中定义  
  
// --> 以下变量/常量不改动  
const W = 600; // canvas宽  
const H = 400; // canvas高  
  
const START_TEXT = "请随我进入"; // scene2文本相关  
const START_FONT_HEIGHT = 60;  
const TEXT_LINE_WIDTH = 4;  
  
const END_TEXT = "向往的地方"; // scene4文本相关  
const END_FONT_HEIGHT = 50;  
const STROKE_COLOR = "rgb(0,0,100)";  
const SHADOW_COLOR = 'rgba(0,0,100,0.2)';  
  
const OUTTER_COLOR = 'rgba(0,0,100,0.6)'; // 渐变色相关  
const INNER_COLOR = '#fff';  
  
const PATTERN_IMAGE = "images/img.jpg"; // 图像相关  
  
const INTERVAL = 100; 
const START_RADIUS = 10;  
const DELTA_RADIUS = 20; 
const START_ANGLE = 0;  
const DELTA_ANGLE = 30;  
  
var txt; // 文本对象（未使用，但保留）  
var gradient; // 渐变的样式  
var pattern; // 图案填充的样式  
var img = new Image(); // 图片对象  
var id; // 动画循环的id  
var radius, // 动画中扇形半径  
    angle; // 动画中扇形角度  
  
// ..................函数定义区...................  
  
// 绘制渐变色的canvas背景  
function drawBackground() {  
    // 【请补充】
    context.save();  
    gradient = context.createLinearGradient(0, 0, W, 0);  
    gradient.addColorStop(0, OUTTER_COLOR);  
    gradient.addColorStop(0.5, INNER_COLOR);  
    gradient.addColorStop(1, OUTTER_COLOR);  
    context.fillStyle = gradient;  
    context.fillRect(0, 0, W, H);  
    context.restore();  
}  
  
// 绘制文本，包括描边和填充  
function drawText(canvas, text, isStroke) {  
    context.font = START_FONT_HEIGHT + 'px Arial';  
    context.textAlign = 'center';  
    context.textBaseline = 'middle';  
  
    if (isStroke) {  
        context.lineWidth = TEXT_LINE_WIDTH;  
        context.strokeStyle = STROKE_COLOR;  
        context.strokeText(text, W / 2, H / 2);  
    } else {  
        context.fillStyle = pattern;  
        context.fillText(text, W / 2, H / 2);  
    }  
}  
  
// scene0：页面初始化时：canvas及图像相关设置  
function scene0() {  
    console.log('scene0');  
    canvas = document.getElementById("mycanvas");  
    context = canvas.getContext("2d");  
    canvas.width = W;  
    canvas.height = H;  
  
    img.src = PATTERN_IMAGE;  
    img.onload = onImgLoad;  
}  
  
// scene1：图片加载完成后：绘制背景及图案填充的描边文本START_TEXT  
function scene1() {  
    console.log('scene1');  
    drawBackground();  
    pattern = context.createPattern(img, 'repeat');  
    drawText(canvas, START_TEXT, 1); // 描边  
    drawText(canvas, START_TEXT, 0); // 填充  
    canvas.onclick = onCanvasClick;  
}  
  
// scene2：鼠标点击后扇形动画  
function scene2() {  
    console.log('scene2');  
    angle = START_ANGLE;  
    radius = START_RADIUS;  
    animate();  
  
    function animate() {  
        if (angle <= 360) {  
            clear(canvas);  
            drawBackground();  
  
            context.save();  
            context.beginPath();  
            context.moveTo(W / 2, H / 2);  
            context.arc(W / 2, H / 2, radius, Math.PI * (2 - (angle / 180)), Math.PI * 2, false);  
            context.closePath();  
            context.clip();  
  
            context.fillStyle = pattern;  
            context.fillRect(0, 0, W, H);  
  
            context.restore();  
  
            angle += DELTA_ANGLE;  
            radius += DELTA_RADIUS;  
  
            id = requestAnimationFrame(animate);  
        } else {  
            cancelAnimationFrame(id);  
            scene3();  
        }  
    }  
}  
  
// scene3：动画完成后绘制END_TEXT  
// scene3：动画完成后绘制END_TEXT  
function scene3() {  
    console.log('scene3');  
    clear(canvas);  
  
    // 重新绘制背景和图案填充  
    drawBackground();  
    pattern = context.createPattern(img, 'repeat');  
    context.save();  
    context.beginPath();  
    context.moveTo(W / 2, H / 2);  
    context.arc(W / 2, H / 2, radius, Math.PI * (2 - (angle / 180)), Math.PI * 2, false);  
    context.closePath();  
    context.clip();  

    context.fillStyle = pattern;  
    context.fillRect(0, 0, W, H);  

    context.restore();  
  
    // 绘制END_TEXT  
    context.save();  
    context.font = END_FONT_HEIGHT + 'px Arial';  
    context.textAlign = 'center';  
    context.textBaseline = 'middle';  
    context.fillStyle = STROKE_COLOR;  
    context.fillText(END_TEXT, W / 2, H / 2);  
  
    // 绘制END_TEXT的镜像（阴影效果）  
    context.globalAlpha = 0.5;  
    context.scale(-1, 1);  
    context.translate(-W, 0);  
    context.fillStyle = SHADOW_COLOR;  
    context.fillText(END_TEXT, W / 2, H / 2+50);  
    context.restore();  
}
  
// 清屏函数  
function clear(canvas) {  
    context.clearRect(0, 0, canvas.width, canvas.height);  
}  
  
// 事件响应函数  
function onImgLoad() {  
    scene1();  
}  
  
function onCanvasClick() {  
    scene2();  
    canvas.onclick = null;  
}  
  
// 初始化  
function init() {  
    scene0();  
}  
init(); // 程序入口