import Image from "next/image";
import Modal from "./ui/modal";

function ImagePreviewModal({ isOpen, setIsOpen, file, onOpen, onClose }) {
  return (
    <>
      <Modal onClose={() => setIsOpen(false)} isOpen={isOpen} isCentered>
        <Image
          alt="image-preview"
          src={file}
          width={500}
          height={500}
          className="pointer-events-none select-none block w-full mx-auto bg-transparent"
        />
      </Modal>
    </>
  );
}

export default ImagePreviewModal;
