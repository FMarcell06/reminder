import React from "react";
import { useState } from "react";
import {
  Button,
  Card,
  CardBody,
  CardImg,
  CardSubtitle,
  CardText,
  CardTitle,
} from "reactstrap";
import { MyModal } from "./MyModal";
import { AnimatePresence, motion } from "motion/react";

export const PersList = ({ pers, setPers }) => {
  const [selImg, setSelImg] = useState(null);
  const [selTitle, setSelTitle] = useState(null);
  const [modal, setModal] = useState(false);

  const toggle = (img, title) => {
    setSelTitle(title);
    setSelImg(img);
        setModal(!modal)

  };
  const handleDelete = (id) => {
    setPers(prev => prev.filter((obj) => obj.id != id));
  };
  return (
    <div
      className=" mt-2 p-1 content"
      style={{
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        flexWrap: "wrap",
        gap: "10px",
        maxWidth:"1500px",
        margin:"auto"
      }}
    >
      {pers.map((obj) => (
        <AnimatePresence key={obj.id}>
        {obj? <motion.div animate={{ rotate: 360 }} style={{ width: "300px", hight:"200px"}}>
          <Card>
            <CardImg alt={obj.name} src={obj.image} style={{padding:"10px", width:"300px"}} onClick={()=>toggle(obj.image,obj.name)} top width="100%" />
            <CardBody>
              <CardTitle tag="h5">{obj.name}</CardTitle>
              <Button onClick={() => handleDelete(obj.id)}>Delete</Button>
            </CardBody>
          </Card>
        </motion.div> : null}
        </AnimatePresence>
      ))}
        {modal && <MyModal modal={modal} setModal={setModal} selImg={selImg} selTitle={selTitle} />}

    </div>
  );
};
