import React, { useEffect, useRef, useState } from "react";
import useTheme from "../utils/useTheme"
import "./MatchingShapesGame.css"


const MatchingShapesGame = () => {
    const canvasRef = useRef(null);
    const theme = useTheme();
    
    //TODO (Xander): update with other sources of screen-updating game state
    const [gameState, setGameState] = useState({
	lives: 0,
	score: 0,
    });

    const gameConsts = useRef({
	rows: 3,
	cols: 3,
	maxPoly: 4,
	slices: 4
    });

    //TODO: function for tiles -> ensure doesn't redraw/re-randomize each time

    //TODO: fill in html for game
    //TODO: figure out how to dynamically draw rows by cols tiles
    return ();
};

export default MatchingShapesGame;
