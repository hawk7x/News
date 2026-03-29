// БАСПАХАНА

import React, { Component } from 'react'
import NewsItem from './NewsItem';

export default class News extends Component {
    constructor(props){   // ең бірінші орындалатын функция, ресторандағы сөре(state)
        super(props);
        this.state = {
            articles: [],
            loading: false,
            page: 1,
            totalResults: 0
        }
    }

    async componentDidMount(){  // сөрені тамақпен толтыру
        let url = "https://newsapi.org/v2/everything?q=apple&from=2026-03-23&to=2026-03-23&sortBy=popularity&apiKey=ef89975c992940008ddb57dd319a4f70&pageSize=10"; // &pageSize=10 дегеніміз, әр бетте 10 мақала көрсету, егер pageSize=20 болса, онда әр бетте 20 мақала көрсетіледі
        let data = await fetch(url);
        let parsedData = await data.json();
        this.setState({articles: parsedData.articles, totalResults: parsedData.totalResults}); // totalResults - бұл жалпы мақалалар саны, яғни 1000-нан астам мақала бар, бірақ біз тек 10-ын көрсетеміз, сондықтан бізге totalResults керек, өйткені біз оны келесі және алдыңғы кнопкаларды басқан кезде беттің соңына жеткенімізді тексеру үшін қолданамыз
    }

    handlePrevClick = async () =>{
        console.log("Prev");
        let url = `https://newsapi.org/v2/everything?q=apple&from=2026-03-23&to=2026-03-23&sortBy=popularity&apiKey=ef89975c992940008ddb57dd319a4f70&page=${this.state.page - 1}&pageSize=10`; // page-1 дегеніміз, ағымдағы беттен бір бет артқа өту, &page= дәл осылай бетті көрсете аламыз  `` бұл шаблондық жол, ${} бұл шаблондық жолдың ішінде JS кодын жазу үшін қолданылады
        let data = await fetch(url);
        let parsedData = await data.json();
        if (parsedData.articles){
            this.setState({
                articles: parsedData.articles,
                page: this.state.page - 1,
                totalResults: parsedData.totalResults
        });
        }
    }

    handleNextClick = async () =>{
        console.log("Next");
        let url = `https://newsapi.org/v2/everything?q=apple&from=2026-03-23&to=2026-03-23&sortBy=popularity&apiKey=ef89975c992940008ddb57dd319a4f70&page=${this.state.page + 1}&pageSize=10`;
        let data = await fetch(url)
        let parsedData = await data.json();
        if (parsedData.articles){
            this.setState({
                articles: parsedData.articles,
                page: this.state.page + 1,
                totalResults: parsedData.totalResults
        })
        }
    }


  render() {  // бұл нақты нәтижені көрсетуші(ресторандағы тұтынушының үстелі), ресторандағы даяшы
    return (
        <div className="container my-3">  {/* CONTAINER BOOTSTRAP*/}
            <h2>News</h2>
            <div className="row">         {/* ROW BOOTSTRAP*/}
                {this.state.articles && this.state.articles.map((element => {
                    return (
                        <div className="col-md-4" key={element.url}>  {/* 4 колонкалық жол 12/4 = 3 (яғни 3 карта сияды, bootstrap-та барлығы 12 ұяшық бар) KEY - өте маңызды      ROW BOOTSTRAP*/}
                            <NewsItem
                                title = {element.title ? element.title.slice(0,45) : ""} // title-ды 45 символға дейін қысқарту, егер title болмаса, онда бос жол беру
                                description = {element.description ? element.description.slice(0,70): ""} //   description-ды 100 символға дейін қысқарту, егер description болмаса, онда бос жол беру
                                urlToImage = {element.urlToImage}
                                url = {element.url}
                            />
                        </div>
                    )
                }))}
            </div>
            <div className="container d-flex justify-content-between"> {/* контейнерді флексбоксқа айналдырып, элементтерді екі жаққа орналастыру */}
                <button disabled={this.state.page <= 1} type="button" class="btn btn-dark" onClick={this.handlePrevClick}>&#8592; Previous</button>        {/* &#8592; бұл стрелка, ал disabled={this.state.page<=1} дегеніміз, егер page 1-ден кіші немесе тең болса, онда бұл кнопка басылмайды, яғни бірінші бетте болғанда Previous кнопкасы басылмайды */}
                <button disabled={this.state.page + 1 > Math.ceil(this.state.totalResults / 10) || this.state.page >= 10} type="button" class="btn btn-dark" onClick={this.handleNextClick}>Next &#8594;</button>  {/* disabled={this.state.page + 1 > Math.ceil(this.state.totalResults / 10) дегеніміз, егер келесі бет жалпы беттер санынан үлкен болса, онда кнопка басылмайды, яғни соңғы бетте болғанда Next кнопкасы басылмайды. Math.ceil(this.state.totalResults / 10) дегеніміз, жалпы беттер санын есептеу, яғни totalResults-ты pageSize-қа бөлу және оны жоғарыға дөңгелектеу, мысалы, егер totalResults 95 болса және pageSize 10 болса, онда жалпы беттер саны 10 болады (95/10 = 9.5, оны жоғарыға дөңгелектесек 10 болады)  ZHANE  Біз || this.state.page >= 10 деген шарт қостық. Бұл: «Немесе бет саны 10-ға жетсе, батырманы бәрібір өшір» деген сөз. Тегін болғандықтан тек 100 мақаланы ғана көрсетеді, яғни ол 10 бетке тең */} 
            </div>
        </div>
    )
  }
}
