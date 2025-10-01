import { getContext } from "./module.js";

document.addEventListener("DOMContentLoaded", function(){
    const ctx = getContext("#mycanvas");
    const canvas = document.getElementById("myCanvas");

    // ท้องฟ้า
    ctx.save();
    ctx.translate(-1500, -370);
    ctx.scale(30, 7);
    ctx.fillStyle = "rgba(54, 152, 243, 1)";
    ctx.fillRect(50, 50, 50, 50);
    ctx.restore();

    // แม่น้ำ
    ctx.save();
    ctx.translate(100, 290);
    ctx.scale(2.5, 2.5);
    ctx.fillStyle = '#4aa3e0';
    ctx.beginPath();
    ctx.moveTo(180, 0);
    ctx.bezierCurveTo(160, 100, 220, 300, 180, 400);
    ctx.lineTo(220, 400);
    ctx.bezierCurveTo(240, 300, 180, 100, 220, 0);
    ctx.closePath();
    ctx.fill();
    ctx.restore();

    // ดวงอาทิต
    ctx.save();
    ctx.translate(270, 30);
    ctx.scale(1, 1);
    ctx.beginPath();
    ctx.arc(200, 100, 50, 0, Math.PI * 2); 
    ctx.fillStyle = '#FFD700'; 
    ctx.fill();
    ctx.restore();

    // กังหันลม
    ctx.save();
    ctx.translate(650,165);
    ctx.scale(0.5, 0.5);
    ctx.fillStyle = '#D9C3A0';
    ctx.fillRect(220, 250, 40, 80); 
    ctx.save();
    ctx.translate(240, 250); 
    for(let i=0; i<4; i++){ // ใบพัด
    ctx.rotate(Math.PI / 2);
    ctx.beginPath();
    ctx.moveTo(0,0);
    ctx.lineTo(5, -50);
    ctx.lineTo(-5, -50);
    ctx.closePath();
    ctx.fillStyle = '#CCCCCC';
    ctx.fill();
        }   
        // หลังคา
    ctx.restore();
    ctx.fillStyle = '#CC3300';
    ctx.beginPath();
    ctx.moveTo(220, 250);
    ctx.lineTo(240, 230);
    ctx.lineTo(260, 250);
    ctx.closePath();
    ctx.fill();
    ctx.restore();

    // ภูเขาด้านซ้าย
    ctx.save();
    ctx.translate(-120, -20);
    ctx.scale(2, 1);
    ctx.beginPath();
    ctx.moveTo(50, 350);      
    ctx.lineTo(250, 100);  
    ctx.lineTo(450, 350);    
    ctx.closePath();
    ctx.fillStyle = "rgba(85, 55, 22, 1)";  
    ctx.fill();
    ctx.restore();

    // ภูเขาด้านขวา
    ctx.save();
    ctx.translate(650, -20);
    ctx.scale(2, 1);
    ctx.beginPath();
    ctx.moveTo(50, 350);      
    ctx.lineTo(250, 100);  
    ctx.lineTo(450, 350);    
    ctx.closePath();
    ctx.fillStyle = "rgba(85, 55, 22, 1)";  
    ctx.fill();
    ctx.restore();

    // ก้อนเมฆ
    ctx.save();
    ctx.translate(100, 100);
    ctx.scale(1.8, 1.4);
    ctx.fillStyle = 'rgba(255, 255, 255, 0.9)';
    ctx.beginPath();
    ctx.arc(0, 0, 20, 0, Math.PI * 2);
    ctx.arc(25, -10, 25, 0, Math.PI * 2);
    ctx.arc(50, 0, 20, 0, Math.PI * 2);
    ctx.arc(25, 10, 22, 0, Math.PI * 2);
    ctx.closePath();
    ctx.fill();
    ctx.restore();
    
    // ก้อนเมฆ
    ctx.save();
    ctx.translate(700, 100);
    ctx.scale(1.8, 1.4);
    ctx.fillStyle = 'rgba(255, 255, 255, 0.9)';
    ctx.beginPath();
    ctx.arc(0, 0, 20, 0, Math.PI*2);
    ctx.arc(25, -10, 25, 0, Math.PI*2);
    ctx.arc(50, 0, 20, 0, Math.PI*2);
    ctx.arc(25, 10, 22, 0, Math.PI*2);
    ctx.closePath();
    ctx.fill();
    ctx.restore();  

    // โรงเก็บของ
    ctx.save();
    ctx.translate(-60, 355);
    ctx.scale(0.8, 0.8);
    ctx.fillStyle = '#97291dff';
    ctx.fillRect(100, 200, 80, 60);
    ctx.fillRect(180, 200, 80, 60);
    ctx.fillRect(100, 140, 160, 60);
    // หลังคา
    ctx.fillStyle = '#dcdbdbff'; 
    ctx.beginPath();
    ctx.moveTo(100, 200);
    ctx.lineTo(140, 170);
    ctx.lineTo(180, 200);
    ctx.closePath();
    ctx.fill();
    ctx.beginPath();
    ctx.moveTo(180, 200);
    ctx.lineTo(220, 170);
    ctx.lineTo(260, 200);
    ctx.closePath();
    ctx.fill();
    ctx.beginPath();
    ctx.moveTo(100, 140);
    ctx.lineTo(180, 100);
    ctx.lineTo(260, 140);
    ctx.closePath();
    ctx.fill();
    // ประตู, หน้าต่าง
    ctx.fillStyle = '#9a5a1aff';
    ctx.fillRect(140, 230, 20, 30); 
    ctx.fillRect(120, 210, 15, 15);
    ctx.fillRect(210, 210, 15, 15); 
    ctx.restore();

    // สะพาน
    ctx.save();
    ctx.translate(282, 200);
    ctx.scale(1.5, 1.5);
    ctx.fillStyle = '#8B5A2B'; 
    ctx.fillRect(157, 180, 80, 20); 
    ctx.fillStyle = '#654321';
    ctx.fillRect(165, 200, 5, 20);
    ctx.fillRect(225, 200, 5, 20);
    ctx.fillStyle = '#8B4513';
    ctx.fillRect(157, 180, 80, 3); 
    ctx.fillRect(157, 197, 80, 3); 
    ctx.restore();

    // ทางเดิน
    ctx.save();
    ctx.translate(-150, 380);
    ctx.scale(1.5, 1);
    ctx.fillStyle = '#A0522D';
    ctx.fillRect(50, 180, 400, 40); 
    ctx.restore();

    // แปลงช้าว
    ctx.save();
    ctx.translate(875, 300);
    ctx.scale(1.5, 1.5);
    ctx.fillStyle = '#5e361dff'; 
    ctx.fillRect(50, 100, 400, 200);
    for(let row=0; row<10; row++){
    for(let col=0; col<20; col++){
    const x = 55 + col*20;
    const y = 105 + row*18;
    ctx.fillStyle = '#228B22';
    ctx.fillRect(x, y, 2, 10);
    ctx.fillStyle = '#FFD700';
    ctx.beginPath();
    ctx.arc(x+1, y, 4, 0, Math.PI * 2);
    ctx.fill();
    }   
}
    ctx.restore();

    // รถเกี่ยวข้าว
    ctx.save();
    ctx.translate(600, 330);
    ctx.scale(1, 1);
    ctx.fillStyle = '#FF6600'; 
    ctx.fillRect(200, 250, 80, 30);
    // ที่คนขับ
    ctx.fillStyle = '#CC3300';
    ctx.fillRect(200, 240, 40, 15);
    // ล้อใหญ๋
    ctx.beginPath();
    ctx.arc(280, 280, 12, 0, Math.PI*2);
    ctx.fillStyle = '#333';
    ctx.fill();
    // ล้อเล็ก
    ctx.beginPath();
    ctx.arc(210, 280, 18, 0, Math.PI*2);
    ctx.fill();
    // ที่เกี่ยวข้าว
    ctx.fillStyle = '#228B22'; 
    ctx.fillRect(280, 255, 20, 10);
    ctx.fillRect(280, 245, 20, 10);
    ctx.fillRect(280, 265, 20, 10);
    ctx.fillStyle = '#AAAAAA';
    ctx.fillRect(300, 250, 10, 30);
    ctx.restore();

    // รั้ว
    ctx.save();
    ctx.translate(-60, 565);
    ctx.scale(1.3, 0.3);
    ctx.strokeStyle = '#321f07ff'; 
    ctx.lineWidth = 4;
// เสาไม้แนวตั้ง
for(let x=50; x<=450; x+=50){
    ctx.beginPath();
    ctx.moveTo(x, 50);
    ctx.lineTo(x, 150);
    ctx.stroke();
}
// เสาไม้แนวนอน 
for(let y=70; y<=130; y+=30){
    ctx.beginPath();
    ctx.moveTo(50, y);
    ctx.lineTo(450, y);
    ctx.stroke();
}

// ต้นไม้
ctx.save();
ctx.translate(70, -705);
ctx.scale(0.6, 2.1);
ctx.fillStyle = "#8B5A2B";
ctx.fillRect(240, 250, 20, 80);
ctx.beginPath();
ctx.arc(250, 230, 40, 0, Math.PI * 2);
ctx.arc(220, 250, 35, 0, Math.PI * 2);
ctx.arc(280, 250, 35, 0, Math.PI * 2);
ctx.fillStyle = "#52b720ff";
ctx.fill();
ctx.restore();



// ตัวบ้าน
ctx.save();
ctx.translate(220, -540);
ctx.scale(0.5, 1.5);
ctx.fillStyle = "#F4C27F";
ctx.fillRect(150, 200, 200, 150);
// ประตู
ctx.fillStyle = "#8B5A2B";
ctx.fillRect(235, 270, 30, 80);
// หน้าต่างซ้าย
ctx.fillStyle = "#9fd4ff";
ctx.fillRect(175, 230, 40, 30);
ctx.strokeRect(175, 230, 40, 30);
// หน้าต่างขวา
ctx.fillRect(285, 230, 40, 30);
ctx.strokeRect(285, 230, 40, 30);
//  หลังคา 
ctx.beginPath();
ctx.moveTo(140, 200);  
ctx.lineTo(250, 120);   
ctx.lineTo(360, 200);   
ctx.closePath();
ctx.fillStyle = "#B5522A";
ctx.fill();
ctx.strokeStyle = "#5A2E1A";
ctx.stroke();
ctx.restore();
   














































































})