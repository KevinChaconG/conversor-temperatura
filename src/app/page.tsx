export default function Home() {

type conversor = 'celsius' | 'farenheit' | 'kelvin'

const conversorCelsius = (c: number, conv:conversor)=>{

  if (conv==='farenheit')
    return (c*9/5) +32;
  if (conv==='kelvin')
    return (c +273.15)
  
  console.log('La conversion de 32°C a Farenheit es: ', conversorCelsius(32, 'celsius'))
  console.log('La conversion de 32°C a Kelvin es: ', conversorCelsius(32, 'kelvin'))
  
}

const conversorFarenheit = (f: number, conv:conversor)=>{

  if (conv==='celsius')
    return (f-32)*5/9;
  if (conv==='kelvin')
    return (f-32)*5/9 +273.15
  
  console.log('La conversion de 95°F a Celsius es: ', conversorFarenheit(95, 'farenheit'))
  console.log('La conversion de 95°F a Kelvin es: ', conversorFarenheit(95, 'kelvin'))
  
}

const conversorKelvin = (k: number, conv:conversor)=>{

  if (conv==='celsius')
    return k-273.15;
  if (conv==='farenheit')
    return (k-273.15)*9/5+32
  
  console.log('La conversion de 300°K a Celsius es: ', conversorKelvin(300, 'celsius'))
  console.log('La conversion de 300°K a Farenheit es: ', conversorKelvin(300, 'farenheit'))
  
}

  const cToF = conversorCelsius(32, 'farenheit');
  const cToK = conversorCelsius(32, 'kelvin');
  const fToC = conversorFarenheit(95, 'celsius');
  const fToK = conversorFarenheit(95, 'kelvin');
  const kToC = conversorKelvin(300, 'celsius');
  const kToF = conversorKelvin(300, 'farenheit');


  return (
    <div className="font-sans grid grid-rows-[20px_1fr_20px] items-center justify-items-center min-h-screen p-8 pb-20 gap-16 sm:p-20">
      <main className="flex flex-col gap-[32px] row-start-2 items-center sm:items-start">

        <h1>Conversor de Celsius</h1>
        <p>La conversion de 32°C a Farenheit es: {cToF}</p>
        <p>La conversion de 32°K a Kelvin° es: {cToK}</p>

        <h1>Conversor de Farenheit</h1>
        <p>La conversion de 95°F a Celsius es: {fToC}</p>
        <p>La conversion de 95°K a Kelvin es: {fToK}</p>

          <h1>Conversor de Kelvin</h1>
        <p>La conversion de 300°K a Celsius es: {kToC}</p>
        <p>La conversion de 300°K a Farenheit es: {kToF}</p>



        {
          
        }





      </main>

    </div>
  );
}
