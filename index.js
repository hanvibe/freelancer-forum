/**
 * @typedef Freelancer
 * @property {string} name
 * @property {string} occupation
 * @property {number} rate
 */

// === Constants ===
const NAMES = ["Alice", "Bob", "Carol", "Dave", "Eve"];
const OCCUPATIONS = ["Writer", "Teacher", "Programmer", "Designer", "Engineer"];
const PRICE_RANGE = { min: 20, max: 200 };
const NUM_FREELANCERS = 100;

function createFreelancer() {
  const randomName =
    NAMES[Math.floor(Math.random() * NAMES.length)];

  const randomOccupation =
    OCCUPATIONS[Math.floor(Math.random() * OCCUPATIONS.length)];

  const randomRate =
    Math.floor(
      Math.random() *
        (PRICE_RANGE.max - PRICE_RANGE.min + 1)
    ) + PRICE_RANGE.min;

  return {
    name: randomName,
    occupation: randomOccupation,
    rate: randomRate,
  };
}

const freelancers = [];
for (let i = 0; i< NUM_FREELANCERS; i++){
    freelancers.push(createFreelancer());
}

function getAverageRate() {
  let total = 0;

  for (let freelancer of freelancers) {
    total += freelancer.rate;
  }

  return total / freelancers.length;
}

const averageRate = getAverageRate();

function render() {
  const app = document.querySelector("#app");

  app.innerHTML = `
    <h1>Freelancer Forum</h1>
    <p>The average rate is $${averageRate.toFixed(2)}</p>

  <table>
    <thead>
      <tr>
        <th>NAME</th>
        <th>OCCUPATION</th>
        <th>RATE</th>
      </tr>
    </thead>

    <tbody id="freelancerRows"></tbody>
  </table>
  `;

  app.querySelector("#freelancerRows").replaceWith(FreelancerRows());
}

render();
function FreelancerRows() {
  const tbody = document.createElement("tbody");

  for (let freelancer of freelancers) {
    const tr = document.createElement("tr");

    tr.innerHTML = `
      <td>${freelancer.name}</td>
      <td>${freelancer.occupation}</td>
      <td>$${freelancer.rate}</td>
    `;

    tbody.append(tr);
  }

  return tbody;
}
