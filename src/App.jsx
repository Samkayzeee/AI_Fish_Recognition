import { useState } from 'react'
import axios from 'axios';


function App() {

  const [image, setImage] = useState(null);

    const handleImageChange = (e) => {
        const selected = e.target.files[0];
        setImage(selected);
        // setPreview(URL.createObjectURL(selected));
    }

    const handleSubmit = async (e) => {
      e.preventDefault();

      if (!image) return console.log("Pls Input an Image");

      const formData = new FormData();
      formData.append("file", image);


      try {
      const response = await axios.post(
      "https://api.fishial.ai/v1/classify",
      formData,
      {
        headers: {
          "Content-Type": "application/octet-stream",
          "x-api-key": "b21958c05f5e5925070b49bb", // put your API key in .env
        },
      }
      
    );

    console.log(response);

      } catch (error) {
        console.log(error.message);
        console.log("That didn't work");
        
        
      }

    }




  return (
    <>
      <div>

          <form action="" onSubmit={handleSubmit}>


            <input type="file"  className="my-2 py-2" required name="image" accept="image/*"
            onChange={handleImageChange}
            />

          <button className='bg-red-500'> Check for spicy </button>
          </form>
      </div>
    </>
  )
}

export default App
