import React,{useState} from 'react'

export const QRcode = () => {

  const [img,setImg]=useState();
  const [loading,setLoading]=useState(false);
  const [qrData,setQrData]=useState();
  const [qrSize,setQrSize]=useState();

  async function generateQR(){
    setLoading(true);
    try{
      const url=`https://api.qrserver.com/v1/create-qr-code/?size=${qrSize}X${qrSize}&data=${encodeURIComponent(qrData)}`;
      setImg(url);
    }catch(error){
      console.log("Error generating QRcode",error);
    }finally{
      setLoading(false);
    }
  }
  function downloadQR(){
    fetch(img).then((response)=>response.blob()).then((blob)=>{

        const link=document.createElement("a");
        link.href=URL.createObjectURL(blob);
        link.download="qrcode.png";
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
      });
  }
 
  return (
    <div className='main'>
      <h1>QR CODE GENERATOR</h1>
      {loading && <p>Please wait.....</p>}
      <img src={img}></img>
        <div className='smain'>
       
            <label>Data for QR code:</label>
            <input type='text'  value={qrData} id='data' placeholder='Enter data for QRcode' onChange={(e)=>setQrData(e.target.value)} ></input>
            <label>image size:(eg.150)</label>
            <input type='text' id='image' value={qrSize} placeholder='Enter image size' onChange={(e)=>setQrSize(e.target.value)}></input>
            <button onClick={generateQR} disabled={loading}>Generate QR Code</button>
            <button onClick={downloadQR}>Download QR Code</button>
        </div> 
    </div>
  )
}

