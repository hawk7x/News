// БАСПАХАНА

import React, { Component } from 'react'
import NewsItem from './NewsItem';

export default class News extends Component {
    constructor(props){   // ең бірінші орындалатын функция, ресторандағы сөре(state)
        super(props);
        this.state = {
            articles: [],
            loading: false,
            page: 1
        }
    }

    async componentDidMount(){  // сөрені тамақпен толтыру
        let url = "https://newsapi.org/v2/everything?q=tesla&from=2026-02-22&sortBy=publishedAt&apiKey=ef89975c992940008ddb57dd319a4f70";
        let data = await fetch(url);
        let parsedData = await data.json();
        this.setState({articles: parsedData.articles});
    }

  render() {  // бұл нақты нәтижені көрсетуші(ресторандағы тұтынушының үстелі), ресторандағы даяшы
    return (
      <div>
        {this.state.articles.map((element => {
            return (
                <NewsItem
                    title = {element.title}
                    description = {element.description}
                />
            )
        }))}
      </div>
    )
  }
}
