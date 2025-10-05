function inputValidation(age: number, distance: number): boolean {
  if (age < 0 || distance < 0) return false;
  if (age >= 150 || distance > 500) return false;
  return true;
}

function calBasePrice(distance: number): number {
  let total = 0;

  const til50Price = 10000;
  const til200Price = 8000;
  const upperPrice = 6000;

  if (distance > 50) {
    total += 50 * til50Price;
  } else {
    total += distance * til50Price;
    return total;
  }

  if (distance > 200) {
    total += 150 * til200Price;
  } else {
    total += (distance - 50) * til200Price;
    return total;
  }

  total += (distance - 200) * upperPrice;
  return total;
}

const BPS = 10000;
const upperAge = [6, 18, 60, 150];
const discountBps = [BPS, 5000, 0, 3000];

export function fare(age: number, distance: number): number {
  if (!inputValidation(age, distance)) {
    throw new Error("Invalid input");
  }

  let price = calBasePrice(distance);

  const tierLength = upperAge.length;

  for (let i = 0; i < tierLength; i++) {
    if (age < upperAge[i]) {
      price = price - Math.floor(price * discountBps[i] / BPS);
      break;
    }
  }

  if (age >= 60 && distance > 300) {
    price = price - Math.floor(price * 2000 / BPS);
  }

  return price;
}

function main() {
  const readline = require('readline');
  const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
  });

  rl.question('Enter age and distance (space separated): ', (input: string) => {
    const [ageStr, distanceStr] = input.trim().split(' ');
    const age = parseInt(ageStr);
    const distance = parseInt(distanceStr);

    try {
      console.log(fare(age, distance));
    } catch (error) {
      console.log((error as Error).message);
    }

    rl.close();
  });
}

if (require.main === module) {
  main();
}