        function search() {
            let country = document.getElementById("input").value;
            fetch(`https://restcountries.com/v3.1/name/${country}`)

                .then(response => response.json())
                .then(data => {
                    let countrydata = ` j
     <h2> 🌍${data[0].name.common}</h2>

      <p><strong>🏛️ Capital:</strong> ${data[0].capital[0]}</p>
      <p><strong> 👥 Population:</strong> ${data[0].population}</p>
    <img src="${data[0].flags.png}" alt="Flag of ${data[0].name.common}" width="100" >
  `;

                    document.getElementById("result1").innerHTML = countrydata;
                });
        }
    