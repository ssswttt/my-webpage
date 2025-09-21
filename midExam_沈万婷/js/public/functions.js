// ** 定义清除某一canvas所绘制内容的函数 **
/**
 * 清除指定大小的canvas
 * @param {Object} canvas 绘制的目标canvas
 */
function clear(canvas) {
    context.clearRect(0, 0, canvas.width, canvas.height);
}


// ** 定义绘制线段的函数 **
/**
 * @param {Object} context 目标canvas的context
 * @param {Number} x1 
 * @param {Number} y1 
 * @param {Number} x2 
 * @param {Number} y2 
 */
function drawLine(context, x1, y1, x2, y2) {
    // 1. 开启新路径
    context.beginPath();

    // 2. 生成路径
    context.moveTo(x1, y1);  //起始点坐标
    context.lineTo(x2, y2);  //终止点坐标

    // 3. 绘制（仅描边）
    context.stroke();
}


// ** 定义绘制圆弧的函数 **
/**
 * 绘制圆形路径
 * @param {Object} context 绘制的目标canvas
 * @param {Object} cirle包括绘制圆心坐标(x,y)、半径r、起始弧度startAngle、终止弧度endAngle和是否顺时针clockwise信息
 * @param {Number} isFill true/1表示填充，反之描边
 */
function drawCircle(context, circle, isFill) {
    // 1. 开启新路径
    context.beginPath();

    // 2. 生成路径
    context.arc(circle.x, circle.y, circle.r, 0, Math.PI * 2);

    // 3. 绘制（填充或描边）
    if (isFill) {
        context.fill(); //绘制填充圆
    } else {
        context.stroke(); //绘制描边圆
    }
}


// ** 定义绘制文本的函数 **
/**
 * 绘制文本
 * @param {Object} context 绘制的目标canvas
 * @param {Object} text 包括字体及大小的font，起始点水平对齐align，起始点垂直基线baseline，起始点坐标(x,y)等信息
 * @param {Number} isFill true/1表示填充，反之描边
 */

function drawText(context, text, isFill) {
    // 1. 设置字体
    context.font = text.props.font; //设置字体大小
    context.font = START_FONT_HEIGHT + 'px Arial';
    // 2. 设置对齐
  
    context.textAlign = 'center';  
    context.textBaseline = 'middle';  
    // 3. 绘制（填充或描边）
    if (isFill) {
        context.fillText(text.text, text.point.x, text.point.y); //绘制填充文本
    } else {
        context.strokeText(text.text, text.point.x, text.point.y); //绘制描边文本
    }
}