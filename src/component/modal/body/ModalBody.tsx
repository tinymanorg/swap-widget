import classNames from "classnames";

interface ModalBodyProps {
  children: React.ReactNode;
  customClassName?: string;
}

function ModalBody({children, customClassName}: ModalBodyProps) {
  return <div className={classNames("modal-body", customClassName)}>{children}</div>;
}

export default ModalBody;
