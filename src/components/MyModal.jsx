import React from "react";
import { useState } from "react";
import { Button, Modal, ModalBody, ModalFooter, ModalHeader } from "reactstrap";

export const MyModal = ({modal, setModal,selImg,selTitle}) => {

  const toggle = () => setModal(!modal);
  return (
    <div>
      <Modal isOpen={modal} toggle={toggle}>
        <ModalHeader toggle={toggle} className="text-capitalize">{selTitle}</ModalHeader>
        <ModalBody>
            <img src={selImg} className="img-fluid" alt="kép"/>
        </ModalBody>
      </Modal>
    </div>
  );
};
