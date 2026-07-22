import React, { useEffect, useRef, useState } from "react";
import useTheme from "../utils/useTheme";

/** Credit
 *
 * Referenced https://blog.ag-grid.com/tetris-to-learn-react/ for insights into
 * using MVC architecture + understanding hooks
 */

const TetrisGame = () => {

    const canvasRef = useRef(null);
    const theme = useTheme();

    //TODO: make dynamic block size
    const blockSize = 50;
    const N_ROWS = 20;
    const N_COLS = 10;

    const WIDTH = window.innerWidth * 0.8;
    const HEIGHT = window.innerHeight * 0.6;
    
    const PIECES = [
	{
	    indices: [
		{x: 0, y: 0},
		{x: 0, y: 1},
		{x: 0, y: 2},
		{x: 0, y: 3},
	    ],
	    width: 1,
	    height: 4,
	    rotate: true
	}, //l piece
	{
	    indices: [
		{x: 0, y: 0},
		{x: 0, y: 1},
		{x: 1, y: 0},
		{x: 1, y: 1},
	    ],
	    width: 2,
	    height: 2,
	    rotate: false
	}, //o piece
	{
	    indices: [
		{x: 0, y: 1},
		{x: 1, y: 0},
		{x: 1, y: 1},
		{x: 2, y: 1},
	    ],
	    width: 3,
	    height: 2,
	    rotate: true
	}, //t piece
	{
	    indices: [
		{x: 0, y: 1},
		{x: 0, y: 2},
		{x: 1, y: 0},
		{x: 1, y: 1},
	    ],
	    width: 2,
	    height: 3,
	    rotate: true
	}, //s piece
	{
	    indices: [
		{x: 0, y: 0},
		{x: 0, y: 1},
		{x: 1, y: 1},
		{x: 1, y: 2},
	    ],
	    width: 2,
	    height: 3,
	    rotate: true
	}, //z piece
	{
	    indices: [
		{x: 0, y: 0},
		{x: 0, y: 1},
		{x: 0, y: 2},
		{x: 1, y: 2},
	    ],
	    width: 2,
	    height: 3,
	    rotate: true
	}, //l piece
	{
	    indices: [
		{x: 0, y: 2},
		{x: 1, y: 0},
		{x: 1, y: 1},
		{x: 1, y: 2},
	    ],
	    width: 2,
	    height: 3,
	    rotate: true
	}, //j piece
    ];

    //Generate new game piece in Model
    const getRandomPiece = () => {
	return PIECES[Math.floor(Math.random() * PIECES.length)];
    }

    //Setup intervals for Model-View updates
    const useActionRegularly = (action, delay) => {
	const copyAction = useRef();

	//keep copy up-to-date
	useEffect( () => {copyAction.current = action}, [action]);

	//reset interval if delay changes
	useEffect( () => {
	    const interval = setInterval( () => {
		copyAction.current();
	    }, delay);
	    return () => clearInterval(interval);
	}, [delay]);
    };

    
    const tick_delay = 500; //ms

    //Auxillary getter
    const getEmptyBoard = () => {
	return Array.from(Array(N_ROWS), () => Array(N_COLS).fill(0));
    }

    //Place falling object on Board -> View
    const placeOnView = (board, piece, pos) => {
	let nextBoard = board;

	piece.indices.forEach( (point) => {
	    const x = point.x + pos.x;
	    const y = point.y + pos.y;

	    //TODO: handle when a piece fails to be placed
	    if (x < 0 || x >= N_COLS || y < 0 || y >= N_ROWS) {return;}

	    //Slice is shallow, second slice needed to modify separately
	    const tmp = nextBoard.slice();
	    tmp[y] = nextBoard[y].slice();
	    tmp[y][x] = 1;
	    nextBoard = tmp;
	});

	return nextBoard;
    };

    //lambda just makes it lazy evaluate, doesn't change semantic meaning
    const [board, setBoard] = useState(getEmptyBoard());
    const [piece, setPiece] = useState(getRandomPiece());
    const [pos, setPos] = useState({x: 0, y: 0});
    const [view, setView] = useState( () => placeOnView(board, piece, pos) );
    const [score, setScore] = useState(0);

    //Auxillary getter
    const getCopyBoard = (board) => {
	return board.map( (row) => {row.slice();});
    }
    
    //Update View on Board clear, Piece rotation, or Position update
    useEffect( () => {
	const newView = placeOnView(board, piece, pos);
	setView(newView);
    }, [board, piece, pos]);

    //Update Model: clear full lines when Board updates
    useEffect( () => {
	const nextBoard = getCopyBoard(board);
	const updateFlag = false;

	//NOTE: review this for off-by-one issue (ref used cols-1)
	const rmRow = (row) => {
	    //top row is row 0, falling goes up
	    for (let y = row; y > 0; y--) {
		for (let x = 0; i < N_COLS; x++) {
		    nextBoard[y][x] = nextBoard[y-1][x];
		}
	    }

	    for (let x = 0; i < N_COLS; x++) {
		nextBoard[0][x] = 0;
	    }
	};
	
	for (let y = 0; y < N_ROWS; y++) {
	    //Every cell in row is filled, remove
	    if (nextBoard.every( (id) => id === 1)) {
		setScore(score + 1000);
		rmRow(y);
	    }
	}

	//Only update board if it changed
	if (updateFlag) {
	    setBoard(nextBoard);
	}
    }, [board]);

    //Model: check if proposed position for dropped piece is valid
    const validPos = (pos, piece) => {
	return piece.indices.every( (point) => {
	    const x = point.x + pos.x;
	    const y = point.y + pos.y;

	    if (x < 0 || x >= N_COLS || y < 0 || y >= N_ROWS) {return false;}
	    if (board[y][x] !== 0) {return false;}

	    return true;
	});
    };

    //Model: move piece down if possible
    const movePos = (x, y) => {
	const nextPos = {x: x + pos.x, y: y + pos.y};

	if (!validPos(nextPos, piece)) {return false;}
	setPos(nextPos);
	return true;
    };

    //Model: rotate piece CW 90 degrees
    const rotatePiece = () => {
	//TODO: allow both CW and CCW rotations
	const xOff = Math.floor(piece.width / 2);
	const yOff = Math.floor(piece.height / 2);

	const rotatedIndices = piece.indices.map( (point) => {
	    return {x: (xOff - (point.y - yOff)), y: (yOff + (point.x - xOff))};
	});

	//NOTE: this should probably swap width/height (ref doesn't)
	const rotatedShape = {
	    indices: rotatedIndices,
	    width: piece.width,
	    height: piece.height
	};

	if (validPos(pos, rotatedShape)) {
	    setPiece(rotatedShape);
	}
    };

    //Update Model: apply movement
    useActionRegularly( () => {
	//move down 1, place shape if not
	if(!movePos(0, 1)) {
	    //Place shape into board
	    setBoard(placeOnView(board, piece, pos));
	    //Get a new random piece
	    setPiece(getRandomPiece());
	    setPos({x: 0, y: 0}); //NOTE: should this be changed?
	}
	
    }, tick_delay);

    //Controller: handle user input
    useEffect( () => {
	const handleKeyDown = (e) => {
	    switch (e.key) {
	    case "ArrowRight":
		movePos(1, 0);
		break;
	    case "ArrowLeft":
		movePos(-1, 0);
		break;
	    case "ArrowDown":
		movePos(0, 1);
		break;
	    case "ArrowUp":
		rotatePiece();
		break;
	    default:
		break;
	    }
	};
	
	window.addEventListener("keydown", handleKeyDown);
	return () => {
	    window.removeEventListener("keydown", handleKeyDown);
	};
    }, []);


    //TODO: display via `view` array

    //Draw when view gets updated
    useEffect(() => {
	const canvas = canvasRef.current;
	const ctx = canvas.getContext("2d");
	let animationFrameId;

	ctx.fillStyle = theme == "dark" ? "#16171d" : "#f4f1f1";
	ctx.fillRect(0, 0, WIDTH, HEIGHT);

	//TODO: make falling block different color
	const fillCell = (x, y) => {
	    ctx.fillStyle = "#ff0000"; //TODO: move into separate file
	    ctx.fillRect(x * blockSize, y * blockSize, blockSize, blockSize);
	}

	for (let y = 0; y < N_ROWS; y++) {
	    for (let x = 0; x < N_COLS; x++) {
		if (view[y][x] === 0) {continue;}
		fillCell(x, y);
	    }
	}
    }, [view]);

    return (
	<div>
	    <canvas ref={canvasRef} width={WIDTH} height={HEIGHT} />
	</div>
    );
};

export default TetrisGame;
