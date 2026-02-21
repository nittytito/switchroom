import React from 'react';

function Light(props) {
  return (
    <button onClick={props.onToggle}>
      {props.isBright ? "Turn OFF" : "Turn ON"}
    </button>
  );
}

export default Light;
