import React, { useEffect, useRef, useState } from "react";
import useTheme from "../utils/useTheme"
import "./MatchingShapesGame.css"


const MatchingShapesGame = () => {
    const [score, setScore] = useState(0);
    /** TODO: store each tile's shape in the array
     *
     *  Each shape can be described using the following propertie:
     *    The number of slices (n)
     *    The shape occupying each slice (tile[0<=k<n])
     */
    const [tiles, setTiles] = useState(Array(9).fill(null));
    /** TODO: store target tile's index in the array
     *
     *  When displaying the target shape, use tiles[targetTile]
     *  This simplifies handleClick() by allowing for simple index checking
     */
    const [targetTile, setTargetTile] = useState(0);

    handleClick = (i) => {
	//TODO: disable clicking if game is over
	if(i !== targetTile) {
	    //TODO: handle game loss / health mechanic
	    return;
	}

	//TODO: handle game win / score mechanic
	//TODO: update game state with a replacement random tile and target tile
	const nextTiles = tiles.slice();
	//nextTiles[i] = "foo";
	setTiles(nextTiles);
    };
    
    const ShapeTile = (value, onShapeClick) => {	
	return (
	    <button
		className="shape-tile"
		onClick={onShapeClick}
	    >
		{value}
	    </button>
	);
    };


    /** NOTE: this approach is static with respect to number of board elements
     *
     *  A complete refactor is likely required for dynamic board width/height
     */
    return (
	<>
	    <div className="board-row">
		<ShapeTile value={tiles[0]} onShapeClick={() => handleClick(0)}/>
		<ShapeTile value={tiles[1]} onShapeClick={() => handleClick(1)}/>
		<ShapeTile value={tiles[2]} onShapeClick={() => handleClick(2)}/>
	    </div>
	    <div className="board-row">
		<ShapeTile value={tiles[3]} onShapeClick={() => handleClick(3)}/>
		<ShapeTile value={tiles[4]} onShapeClick={() => handleClick(4)}/>
		<ShapeTile value={tiles[5]} onShapeClick={() => handleClick(5)}/>
	    </div>
	    <div className="board-row">
		<ShapeTile value={tiles[6]} onShapeClick={() => handleClick(6)}/>
		<ShapeTile value={tiles[7]} onShapeClick={() => handleClick(7)}/>
		<ShapeTile value={tiles[8]} onShapeClick={() => handleClick(8)}/>
	    </div>
	</>
    );
};

export default MatchingShapesGame;
