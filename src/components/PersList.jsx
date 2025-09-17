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
      className="row mt-2 p-5 content"
      style={{
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        height: "80vh",
        flexWrap: "wrap",
        gap: "5px"
      }}
    >
      {pers.map((obj) => (
        <AnimatePresence>
        {obj? <motion.div animate={{ rotate: 360 }} key={obj.id} style={{ width: "350px" }} exit={{ opacity: 0 }}>
          <Card>
            <CardImg alt={obj.name} src={obj.image} style={{padding:"10px"}} onClick={()=>toggle(obj.image,obj.name)} top width="100%" />
            <CardBody>
              <CardTitle tag="h5">{obj.name}</CardTitle>
              <Button onClick={() => handleDelete(obj.id)}>Button</Button>
            </CardBody>
          </Card>
        </motion.div> : null}
        </AnimatePresence>
      ))}
        {modal && <MyModal modal={modal} setModal={setModal} selImg={selImg} selTitle={selTitle} />}

    </div>
  );
};
