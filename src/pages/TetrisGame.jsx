import React, { useEffect, useRef, useState } from "react";


const TetrisGame = () => {
    const boardWidth = 10;
    //Tetris board is visibly 20 high, but I-Pieces on row 19 may go up to 22
    const boardHeight = 23;

    const lineScore = 1;
    const gravityInterval = 1000; //1000ms / block drop
    
    const [score, setScore] = useState(0);
    const [linesCleared, setLinesCleared] = useState(0);
    const [playing, setPlaying] = useState(false);
    const [gameOver, setGameOver] = useState(false);

    //Current falling piece
    const pieceState = useRef({
	originX: 0,
	originY: 0,
	rotation: 0,
	pieceID: 0,
    });


    /** Board originates at top-left (like canvas does)
     *
     *  [3][0] is top left of visible screen (pieces come in from row 0 though)
     *  [22][9] is bottom right
     */
    //Location is false if unoccupied
    const [boardState, setBoardState] = useState(
	Array.from({ length: boardHeight }, () => Array(boardWidth).fill(false))
    );
    /** Maintain an arraylist of lines (by index) that are on-screen
     *    and filled. This allows the useEffect hook to clear them and
     *    drop the remaining tiles accordingly
     */
    //TODO: investigate if this should be useRef instead
    const [flagLinesCleared, setFlagLinesCleared] = useState([]);


    //TODO: investigate possible race condition (add line while clearing)
    /* Handle Cleared Lines */
    useEffect(() => {
	if (flagLinesCleared.length === 0) {return;}

	/* Increment score counter */
	let nextScore = score +
	    flagLinesCleared.length * lineScore +
	    (flagLinesCleared.length === 4) ? lineScore : 0;
	setScore(nextScore);
	setLinesCleared(linesCleared + flagLinesCleared.length);

	/* Clear Filled Lines */
	let nextBoardState = [...boardState];
	let flags = flagLinesCleared.toSorted((a,b)=>b-a);
	for (let i = 0; i < flagLinesCleared.length; i++) {
	    //Remove filled lines (from highest to lowest index)
	    nextBoardState.splice(flags[i], 1);
	}
	for (let i = 0; i < flagLinesCleared.length; i++) {
	    //Add removed lines as new empty lines at top of screen
	    nextBoardState.splice(0, 0, Array(boardWidth).fill(false));
	}
	setBoardState(nextBoardState);

	/* Reset Flag */
	setFlagLinesCleared([]);
    }, [flagLinesCleared]);



    //TODO: check loss condition
    useEffect(() => {
	//(re)start main game loop on state change
	if (!playing || gameOver) {return;}

	const gravityInterval = setInterval(() => {
	    /* Apply block gravity */

	    /* Place landed blocks */
	    
	    /* Flag Cleared Lines */
	}, gravityDelay);
	
	const update = () => {
	    /* Apply User Input */
	    //NOTE: restrict illigal rotations
	};

	const draw = () => {
	    /* Update Canvas */
	};

	const loop = () => {
	    /* Self-Calling Animation Loop */
	    if (!playing || gameOver) {return;}

	    update();
	    draw();

	    animationFrameId = requestAnimationFrame(loop);
	};

	//Init Loop
	animationFrameId = requestAnimationFrame(loop);

	return (() => {
	    cancelAnimationFrame(animationFrameId);
	    clearInterval(gravityInterval);
	});
    }, [playing, gameOver]);

    //HTML description of game
    return ();
};

export default TetrisGame;
