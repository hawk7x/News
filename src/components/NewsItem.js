// ГАЗЕТ БЕТІ

import React, { Component } from 'react'   // шатыр 

export default class NewsItem extends Component { // қабырға

  render() {  // бөлмеге кіру
    
    return (  // не көрсететінін қайтару
        <div>   {/* даяшы нақты қандай тамақ әкелсе, сол ғана көрінеді */ }
            <h1>{this.props.title}</h1>
            <p>{this.props.description}</p>
        </div>
    )
  }
}


