// oop - abstraction

// idea
// implementation pore krbo

/*

   1. interface
    2. abstract class

*/

// // idea

// interface MediaPlayer{
//     play(): void;
//     pause(): void;
//     stop(): void;
// }

// // implementation
// class MusicPlayer implements MediaPlayer{
//     play() {
//         console.log('Playing music....');
//     }
//     pause(){
//         console.log('Music paused...');
//     }
    
//     stop() {
//         console.log('Music stopped');
//     }
// }

// // create instance

// const mezbaPlayer = new MusicPlayer();
// mezbaPlayer.play();


// second example

// idea
abstract class MediaPlayer{
   abstract play(): void;
   abstract pause(): void;
   abstract stop(): void;
}

// can not create instance from abstract class
// const mezbaPlayer = new MediaPlayer();

// implementation
class MezbaPlayer extends MediaPlayer{
    play(){
        console.log(`Playing music...`);
    }
    pause(): void {
        console.log(`Music is paused !`);
    }
    stop(): void {
        console.log('Music is stopped !');
    }
}

const MezbaPlayer1 = new MezbaPlayer();
MezbaPlayer1.play();