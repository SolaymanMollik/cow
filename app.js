/**
 * Get Inp value
 */

const calc = () => {
  let inpWeight = document.getElementById('inpWeight').value;
  let inpTax = Number(document.getElementById('inpTax').value);
  let inpTransport = Number(document.getElementById('inpTransport').value);
  let inpMaking = Number(document.getElementById('inpMaking').value);
  let inpExtra = Number(document.getElementById('inpExtra').value);
  /**
   * income sec
   */
  console.clear();
  let incomeBeef = inpWeight * 680;
  let ip1 = document.getElementById('ip1');
  ip1.innerHTML = `Beef : ${inpWeight} kg X 680 tk = ${incomeBeef} tk`;
  console.log(`Beef : ${inpWeight} kg X 680 = ${incomeBeef} tk`);

  let incoemPaya = 600;
  let ip2 = document.getElementById('ip2');
  ip2.innerHTML = `Paya : 4 pcs X ${incoemPaya / 4} tk = ${incoemPaya} tk`;
  console.log(`Paya = ${incoemPaya}`);

  let ip3 = document.getElementById('ip3');
  ip3.innerHTML = `Camra = 150 tk`;
  console.log(`Camra = 150 tk`);

  let incomeHead = inpWeight * 30;
  let ip4 = document.getElementById('ip4');
  ip4.innerHTML = `Head = ${incomeHead} tk`;
  console.log(`Head = ${incomeHead} tk`);

  let bot = (inpWeight / 100) * 5 * 200;
  let ip5 = document.getElementById('ip5');
  ip5.innerHTML = `Bot : ${(inpWeight / 100) * 5} kg X 200 tk = ${bot} tk`;
  console.log(`Bot : ${(inpWeight / 100) * 5} kg X 200 tk = ${bot} tk`);

  let ip6 = document.getElementById('ip6');
  ip6.innerHTML = `Total = ${incomeBeef + incoemPaya + 150 + incomeHead + bot}`;
  console.log(`Total = ${incomeBeef + incoemPaya + 150 + incomeHead + bot}`);

  /**
   * Exp sec
   */

  let ep1 = document.getElementById('ep1');
  let ep2 = document.getElementById('ep2');
  let ep3 = document.getElementById('ep3');
  let ep4 = document.getElementById('ep4');
  let ep5 = document.getElementById('ep5');
  let ep6 = document.getElementById('ep6');
  let ep7 = document.getElementById('ep7');
  let ep8 = document.getElementById('ep8');

  ep3.innerHTML = 'Transport =' + inpTransport;
  ep4.innerHTML = 'Making =' + inpMaking;
  ep5.innerHTML = 'Extra =' + inpExtra;

  let profit = Math.round(
    ((incomeBeef + incoemPaya + 150 + incomeHead + bot) / 110) * 10
  );
  // console.clear();
  // console.log(profit);
  ep6.innerHTML = 'Profit =' + profit;

  // hat cow price with tax
  console.clear();

  let totalOther = inpTransport + inpMaking + inpExtra;
  let totalEx = profit * 10;
  ep7.innerHTML = 'Total = ' + totalEx;

  //
  // hat cow price with tax
  let totalCPwT = totalEx - totalOther;

  let totalTax = Math.round((totalCPwT / (100 + inpTax || 0)) * inpTax || 0);
  let totalCP = totalCPwT - totalTax;
  ep1.innerHTML = 'beef = ' + totalCP;
  ep2.innerHTML = 'tax = ' + totalTax;

  // Total price with Tax :
  ep8.innerHTML = 'Total price with Tax : ' + totalCPwT;
};
