// ГАЗЕТ БЕТІ

import React, { Component } from 'react'   // шатыр 

export default class NewsItem extends Component { // қабырға

  render() {  // бөлмеге кіру

    let {title, description, urlToImage, url} = this.props;
    const defaultImage = "https://t4.ftcdn.net/jpg/09/84/06/75/360_F_984067530_UvOZR7s4bhoDHsKY1itY4NI302QcTzrQ.jpg";

    // let {title, description, urlToImage} = this.props;  // даяшыға тапсырыс беру, яғни props арқылы title, description,urlToImage дегендерді алып отырмыз
    // const defaultImage = "https://t4.ftcdn.net/jpg/09/84/06/75/360_F_984067530_UvOZR7s4bhoDHsKY1itY4NI302QcTzrQ.jpg";

    return (  // не көрсететінін қайтару
        <div className="my-3">   {/* даяшы нақты қандай тамақ әкелсе, сол ғана көрінеді, card араларындағы column бойынша арақашықтық */ }
          <div className="card" style={{width: "18rem"}}>   {/* CARD BOOTSTRAP */} 
            <img 
              src={!urlToImage ? "https://t4.ftcdn.net/jpg/09/84/06/75/360_F_984067530_UvOZR7s4bhoDHsKY1itY4NI302QcTzrQ.jpg" : urlToImage} 
              className="card-img-top" 
              alt="News"
              // style={{width: "250px", height: "150px"}}          // {{}} бұл объектті білдіреді, яғни сыртқы {1-ші} бұл JS, {2-ші} бұл style объектісінің сипаттамасы
              onError={(e) => {e.target.src = defaultImage}}     // onError event-і көрсетілген суретті жүктеу кезінде қате болған жағдайда орындалады. Бұл жағдайда, егер urlToImage дұрыс болмаса немесе сурет жүктелмесе, онда суретті defaultImage-ге ауыстырады
              />
            <div className="card-body">
              <h5 className="card-title">{title}</h5>
              <p className="card-text">{description}</p>
              <a href={url} className="btn btn-primary" target="_blank" rel="noreferrer">Detailed</a>
            </div>
          </div>
            
                                     
            
        </div>
    )
  }
}





