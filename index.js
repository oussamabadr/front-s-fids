const cssStyleSheet = new CSSStyleSheet()

cssStyleSheet.replaceSync(
  `
    .undesiredElement {
      display: none !important
    }

    .Table_table__DMjFH.Table_table__DMjFH tr:hover td{
      background-color: greenyellow !important;
      cursor: pointer;
    }
  `
)

document.adoptedStyleSheets = [...document.adoptedStyleSheets, cssStyleSheet]

document.getElementsByClassName('Fids_fids__table__0Y2_e')[0].classList.add('undesiredElement')

const departureTableRows = document.getElementsByClassName('Fids_fids__table__0Y2_e')[1]
  .getElementsByTagName('Table')[0].getElementsByTagName('tr');

const usAndCanadaFlightRegex = /FI[68]\d{2}/i


const headerColumns = departureTableRows[0].getElementsByTagName('th')
headerColumns[1].classList.add('undesiredElement');
headerColumns[2].classList.add('undesiredElement');
headerColumns[3].classList.add('undesiredElement');
headerColumns[8].classList.add('undesiredElement');

for (const row of departureTableRows) {
  if (row.getElementsByTagName('td').length === 0) {
    continue;
  }

  const flightNumber = row.getElementsByTagName('td')[0].innerText

  if (!usAndCanadaFlightRegex.test(flightNumber)) {
    row.classList.add('undesiredElement')
  } else {
    row.style.backgroundColor = 'transparent'
    row.getElementsByTagName('td')[1].classList.add('undesiredElement');
    row.getElementsByTagName('td')[2].classList.add('undesiredElement');
    row.getElementsByTagName('td')[3].classList.add('undesiredElement');
    row.getElementsByTagName('td')[8].classList.add('undesiredElement');
  }

}
