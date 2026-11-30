const cssStyleSheet = new CSSStyleSheet()

const arrivalTableElement = document.getElementsByClassName('Fids_fids__table__0Y2_e')[0];
const departureTableElement = document.getElementsByClassName('Fids_fids__table__0Y2_e')[1];

cssStyleSheet.replaceSync(
  `
    .undesiredElement {
      display: none !important;
    }

    .Table_table__DMjFH.Table_table__DMjFH tr:hover td {
      background-color: greenyellow;
      transition:
        background-color 300ms linear,
    }

    .Table_table__DMjFH.Table_table__DMjFH tr:hover td:first-child {
      border-top-left-radius: 10px;
      border-bottom-left-radius: 10px;
    }

    .Table_table__DMjFH.Table_table__DMjFH tr:hover td:last-child {
      border-top-right-radius: 10px;
      border-bottom-right-radius: 10px;
    }

    textarea {
        border: 2px solid #767171;
        border-radius: 6px;
        padding: 5px;
        box-sizing: border-box;
    }

    .Table_table__DMjFH th {
      font-size: 20px;
      text-align: center
    }

    .Table_table__DMjFH td {
      font-size: 17px;
      text-align: center
    }

    .Table_table__DMjFH caption {
      font-size: 25px;
    }

    table thead {
      background-color: black;
    }

    table thead th {
      color: #d6dbe5 !important;
    }

    table tr {
      border-color: #ada7a7 !important;
    }

    .disclaimer {
      text-align: center;
      font-size: 30px;
      font-weight: bold;
      font-family: sans-serif;
    }

    .toggle {
      position: relative;
      display: inline-block;
      width: 60px;
      height: 34px;
    }

    .toggle input {
      display: none;
    }

    .slider {
      position: absolute;
      cursor: pointer;
      top: 0;
      left: 0;
      right: 0;
      bottom: 0;
      background-color: #d6d3d3;
      transition: 0.4s;
      border-radius: 34px;
    }

    .slider:before {
      position: absolute;
      content: "";
      height: 26px;
      width: 26px;
      left: 4px;
      bottom: 4px;
      background-color: #FFF;
      transition: 0.4s;
      border-radius: 50%;
    }

    input:checked + .slider {
      background-color: rgb(197, 60, 18);
    }

    input:checked + .slider:before {
      transform: translateX(26px);
    }
  `
);


const createToggleEl = (row) => {
  const labelTdEl = document.createElement('td');
  const labelEl = document.createElement('label');
  labelEl.classList.add('toggle')

  const checkboxEl = document.createElement('input')
  checkboxEl.type = 'checkbox'
  checkboxEl.id = 'btnToggle'

  labelEl.appendChild(checkboxEl);

  const spanEl = document.createElement('span')
  spanEl.classList.add('slider')
  labelEl.appendChild(spanEl);

  labelTdEl.appendChild(labelEl)

  //labelTdEl.style.textAlign = 'center'

  checkboxEl.onchange = function (event) {
    if (event.target.checked) {
      labelTdEl.parentElement.style.backgroundColor = 'navajowhite'
    } else {
      labelTdEl.parentElement.style.backgroundColor = 'transparent'
    }
  }

  return labelTdEl;
}

function addDisclaimer() {
  const timeUpdateDiv = document.getElementsByClassName('Fids_fids__time__scfQ8')[0];
  const disclaimerDiv = document.createElement('div')
  disclaimerDiv.classList.add('disclaimer')
  const disclaimerSpan1 = document.createElement('span')
  disclaimerSpan1.textContent = "Unofficial Version of"

  const disclaimerSpan2 = document.createElement('span')
  const linkFidsEl = document.createElement('a')
  linkFidsEl.href = 'https://www.kefairport.is/fids'
  linkFidsEl.target = '_blank'
  linkFidsEl.textContent = "Keflavik Airport FIDs Departures↗"
  linkFidsEl.title = 'Open the official Keflavik Airport Fids'
  linkFidsEl.style.textDecoration = 'underline'
  disclaimerSpan2.textContent = ' '
  disclaimerSpan2.append(linkFidsEl);

  disclaimerDiv.append(disclaimerSpan1, disclaimerSpan2);

  timeUpdateDiv.after(disclaimerDiv)
}

addDisclaimer();

const departureTableRows = document.getElementsByClassName('Fids_fids__table__0Y2_e')[1]
  .getElementsByTagName('Table')[0].getElementsByTagName('tr');


function createCommentElement() {
  const commentTd = document.createElement('td');
  const textArea = document.createElement('textarea');
  commentTd.appendChild(textArea);
  return commentTd;
}

(function addCommentColumn() {
  const columnTitleTh = document.createElement('th');
  columnTitleTh.textContent = 'Comment'
  columnTitleTh.style.textAlign = 'center'

  departureTableElement.getElementsByTagName("tr")[0].appendChild(columnTitleTh)

  const tbodyElement = departureTableElement.getElementsByTagName('tbody')[0];
  const dataRowElements = tbodyElement.getElementsByTagName('tr');

  for (const row of dataRowElements) {
    row.appendChild(createCommentElement())
  }
})();

const destinationColumnIndex = 4;

(function addSelectedPassengerFlagColumn() {
  const selectedTh = document.createElement('th');
  selectedTh.textContent = 'Has selected passengers?'
  selectedTh.style.textAlign = 'center';
  departureTableElement.getElementsByTagName('th')[destinationColumnIndex].after(selectedTh)

  const tbodyElement = departureTableElement.getElementsByTagName('tbody')[0];
  const dataRowElements = tbodyElement.getElementsByTagName('tr');

  for (const row of dataRowElements) {
    const toggleEl = createToggleEl(row);
    row.getElementsByTagName('td')[destinationColumnIndex].after(toggleEl);
  }
})();

document.adoptedStyleSheets = [...document.adoptedStyleSheets, cssStyleSheet]

arrivalTableElement.classList.add('undesiredElement')

const usAndCanadaFlightRegex = /FI[68]\d{2}/i

const headerColumns = departureTableRows[0].getElementsByTagName('th')
headerColumns[1].classList.add('undesiredElement');
headerColumns[2].classList.add('undesiredElement');
headerColumns[3].classList.add('undesiredElement');
headerColumns[9].classList.add('undesiredElement');

for (const row of departureTableRows) {
  if (row.getElementsByTagName('td').length === 0) {
    continue;
  }

  const flightNumberTd = row.getElementsByTagName('td')[0]
  const flightNumber = flightNumberTd.textContent

  if (!usAndCanadaFlightRegex.test(flightNumber)) {
    row.classList.add('undesiredElement')
  } else {
    row.style.backgroundColor = 'transparent'
    flightNumberTd.innerHTML = `<a href='https://www.flightradar24.com/${flightNumber}' target="_blank" title='Live Track ✈️ (If departed)'> ${flightNumber} ↗️</a>`
    row.getElementsByTagName('td')[1].classList.add('undesiredElement');
    row.getElementsByTagName('td')[2].classList.add('undesiredElement');
    row.getElementsByTagName('td')[3].classList.add('undesiredElement');
    row.getElementsByTagName('td')[9].classList.add('undesiredElement');
  }
}