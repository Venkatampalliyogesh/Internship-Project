const ctx = document.getElementById('clientsChart').getContext('2d');

new Chart(ctx, {
  type: 'line',
  data: {
    labels: ['2016-17', '2017-18', '2018-19', '2019-20', '2020-21', '2021-22', '2022-23', '2023-24'],
    datasets: [
      {
        label: 'Zerodha',
        data: [2, 3, 4, 8, 20, 35, 60, 72],
        borderColor: '#007bff',
        backgroundColor: 'transparent',
        tension: 0.4,
        pointRadius: 5,
        pointBackgroundColor: '#007bff'
      },
      {
        label: 'Angel One',
        data: [1, 2, 3, 5, 10, 20, 32, 40],
        borderColor: 'orange',
        backgroundColor: 'transparent',
        tension: 0.4,
        pointRadius: 5,
        pointBackgroundColor: 'orange'
      }
    ]
  },
  options: {
    responsive: true,
    plugins: {
      legend: {
        position: 'top',
        labels: {
          boxWidth: 12
        }
      },
      tooltip: {
        mode: 'index',
        intersect: false,
      }
    },
    scales: {
      y: {
        beginAtZero: true,
        ticks: {
          callback: function (value) {
            return value + '%';
          }
        },
        title: {
          display: true,
          text: '% of Market Share',
          font: {
            weight: 'bold'
          }
        }
      },
      x: {
        title: {
          display: true,
          text: 'Financial Year',
          font: {
            weight: 'bold'
          }
        }
      }
    }
  }
});
// Angel One Chart
const angelCtx = document.getElementById('angelOneShareholding').getContext('2d');
new Chart(angelCtx, {
  type: 'bar',
  data: {
    labels: ['Promoters', 'FIIs', 'DIIs', 'Public', 'Others'],
    datasets: [{
      label: 'Angel One',
      data: [42, 24, 10, 10, 1],
      backgroundColor: 'rgba(255, 165, 0, 0.7)',
      borderRadius: 6
    }]
  },
  options: {
    responsive: false,
    plugins: {
      legend: { display: false },
      title: { display: true, text: 'AngelOne ' }
    },
    scales: {
      y: {
        beginAtZero: true,
        ticks: { stepSize: 5 }
      }
    }
  }
});

// Zerodha Chart
const zerodhaCtx = document.getElementById('zerodhaShareholding').getContext('2d');
new Chart(zerodhaCtx, {
  type: 'bar',
  data: {
    labels: ['Promoters', 'FIIs', 'DIIs', 'Public', 'Others'],
    datasets: [{
      label: 'Zerodha',
      data: [30, 28, 27, 10, 1],
      backgroundColor: 'rgba(30, 144, 255, 0.7)',
      borderRadius: 6
    }]
  },
  options: {
    responsive: false,
    plugins: {
      legend: { display: false },
      title: { display: true, text: 'Zerodha ' }
    },
    scales: {
      y: {
        beginAtZero: true,
        ticks: { stepSize: 5 }
      }
    }
  }
});
