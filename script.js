console.log("Hello, Bitch!");

//contain span element to variable
const dateElement = document.getElementById('date');

console.log(dateElement);

let currentDate = new Date();

dateElement.innerHTML = currentDate.toLocaleDateString('en-us', {year: "numeric", month: "long", day: "numeric"});

//API, X Trend
const url = 'https://twitter-trends5.p.rapidapi.com/twitter/request.php';

const options = {
	method: 'POST',
	headers: {
		'x-rapidapi-key': '67ceb4e354msh6ad17ccb3841d09p10165bjsn341eaf49bdeb',
		'x-rapidapi-host': 'twitter-trends5.p.rapidapi.com',
		'Content-Type': 'application/x-www-form-urlencoded'
	},
	body: new URLSearchParams({woeid: "23424934"})
};

// //fetch, send request to API
fetch(url, options)
.then(res => res.json())
.then(result => {
    console.log(result)

    let trendingTopics = [];
    for(let i=0; i<10; i++)
    {
        trendingTopics.push(result.trends[i]);
    }

    let topics = trendingTopics.map(topic => {
    return topic.name;
})

console.log(topics)

let volumes = trendingTopics.map(topic => {
    return topic.volume;
})

console.log(volumes)

const myChart = document.getElementById("myChart");
console.log(myChart);

 let barChart = new Chart(myChart, {
        type: 'bar',
        data: {
          labels: topics,
          datasets: [{
            label: '# of tweets/xeets',
            data: volumes,
            borderWidth: 2,
            backgroundColor: [
                'rgba(255, 99, 132, 0.2)',
                'rgba(255, 159, 64, 0.2)',
                'rgba(255, 205, 86, 0.2)',
                'rgba(75, 192, 192, 0.2)',
                'rgba(54, 162, 235, 0.2)',
                'rgba(153, 102, 255, 0.2)',
                'rgba(201, 203, 207, 0.2)'
            ],
            borderColor: [
                'rgb(255, 99, 132)',
                'rgb(255, 159, 64)',
                'rgb(255, 205, 86)',
                'rgb(75, 192, 192)',
                'rgb(54, 162, 235)',
                'rgb(153, 102, 255)',
                'rgb(201, 203, 207)'
            ],
            hoverBackgroundColor: [
                'rgb(255, 99, 132)',
                'rgb(255, 159, 64)',
                'rgb(255, 205, 86)',
                'rgb(75, 192, 192)',
                'rgb(54, 162, 235)',
                'rgb(153, 102, 255)',
                'rgb(201, 203, 207)'
            ]
          }]
        },
        options: {
          indexAxis: 'y',
          scales: {
            y: {
              beginAtZero: true
            }
          }
        }
    });
})



// let myPost = [
//     {
//     name: "PacquiaoVSBarrios",
//     query: "Pacquiao+VS+Barrios",
//     url: "search?q=%22Pacquiao+VS+Barrios%22",
//     volume: 5400
//     },
//     {
//     name: "BINIConcert",
//     query: "BINI+Concert",
//     url: "search?q=%22BINI+Concert",
//     volume: 40000        
//     },
//      {
//     name: "BlackpinkConcert",
//     query: "Blackpink+Concert",
//     url: "search?q=%22Blackpink+Concert",
//     volume: 540000        
//     }
// ]

// console.log(myPost[1].name);
// console.log(myPost[1].query);
// console.log(myPost[1].url);
// console.log(myPost[1].volume);

