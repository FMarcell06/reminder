import React from "react";
import { useState } from "react";

export const PersList = ({ pers, setPers }) => {
    const [selImg, setSelImg] = useState(null)
    const [selTitle,setSelTitle] = useState(null)

      const toggle = (img,title) => {
    setSelTitle(title)
    setSelImg(img)
};
  return (
    <div className="row mt-2 p-5" style={{ backgroundColor: "blue", display:"flex",alignItems:"center",justifyContent:"center", height:"80vh", flexWrap:"wrap" }}>
      {pers.map((obj) => (
        <div key={obj.id} className="col-md-6 col-sm-12">
          <div className="row mt-3">
            <div className="col-5">
              <img
                className="img-thumbnail img-fluid"
                src={obj.image}
                alt={obj.title}
                style={{ cursor: "pointer" }}
                onClick={() => toggle(obj.image, obj.name)}
              />
            </div>
            <div className="col-7">
              <div className="d-flex justify-content-between border-bottom border-warning">
                <h6 className="text-capitalize">{obj.name}</h6>
                <h6 className="text-warning">${obj.age}</h6>
              </div>
              <div>{obj.desc}</div>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
};
