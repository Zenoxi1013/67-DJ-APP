song="";
scoreLeftWrist=0;
scoreRightWrist=0;

leftwristX=0;
leftwristY=0;
rightwristX=0;
rightwristY=0;

function preload(){
    song=loadSound("hiiiiii.mp3");

}
function setup(){
    canvas = createCanvas(600,500);
    canvas.position(670,400);
    video = createCapture(VIDEO);
    video.hide();
    p= ml5.poseNet(video, modelLoaded);
    p.on('pose', gotPoses);
}
function modelLoaded(){
    console.log("PoseNet is Working!");
}
function gotPoses(results){
    if(results.length > 0){
        console.log(results);
        scoreLeftWrist = results[0].pose.keypoints[9].score;
        console.log("scoreLeftWrist = "+ scoreLeftWrist);  
         scoreRightWrist = results[0].pose.keypoints[10].score;
        console.log("scoreRightWrist = "+ scoreRightWrist);  
        leftwristX = results[0].pose.leftWrist.x;
        leftwristY = results[0].pose.leftWrist.y;
        console.log("leftwristX = " + leftwristX + " and leftwristY =" + leftwristY);
                rightwristX = results[0].pose.rightWrist.x;
       rightwristY = results[0].pose.rightWrist.y;
        console.log("rightwristX = " + rightwristX + " and rightwristY =" + rightwristY);



    }
}
function draw(){
    image(video,0 , 0,600,500);
    fill("#eeff00ff");
    stroke("#268092bf");

        if(scoreRightWrist>0.2){
        circle(rightwristX,rightwristY,67);
         if(rightwristY >0 && rightwristY <= 100){
            document.getElementById("speed").innerHTML = "SPEED = 0.5x";
            song.rate(0.5);
         }
         else if(rightwristY >100 && rightwristY <= 200){
            document.getElementById("speed").innerHTML = "SPEED = 1x";
            song.rate(1);
         }
         else if(rightwristY >200 && rightwristY <= 300){
            document.getElementById("speed").innerHTML = "SPEED = 1.5x";
            song.rate(1.5);
         } 
         else if(rightwristY >300 && rightwristY <= 400){
            document.getElementById("speed").innerHTML = "SPEED = 2x";
            song.rate(2);
         }
         else if(rightwristY >400 && rightwristY<=500){
            document.getElementById("speed").innerHTML = "SPEED = 2.5x";
            song.rate(2.5);
         }
else if(rightwristY >500 && rightwristY <= 200){
 //6 7//
            document.getElementById("speed").innerHTML = "SPEED = 6.7x";
            song.rate(6.7);

        }
        }


    if(scoreLeftWrist>0.2){
        circle(leftwristX,leftwristY,67);
        InNumberleftwristY = Number(leftwristY);
        removed_decimals = floor(InNumberleftwristY);
        volume=removed_decimals/500;
        document.getElementById("volume").innerHTML = "Volume = " + volume;
        song.setVolume(volume);
    }
}
function play(){
    song.play();
    song.setVolume(1);
    song.rate(1);
}
function stop(){
    song.stop();
}
function pause(){
    song.pause()
}
 

