import { submitReview } from "@/services/(dashboard)/order";
import * as Dialog from "@radix-ui/react-dialog";
import { useMutation } from "@tanstack/react-query";
import { Star, X } from "lucide-react";
import { useState } from "react";

const Review = ({ showButton, order_id, customer }) => {
  const [rating, setRating] = useState(0);
  const [text, setText] = useState("");
  const [showModal, setShowModal] = useState(false);

  const handleRatingClick = (value) => {
    setRating(value);
  };

  const { mutate, isPending } = useMutation({
    mutationKey: ["submitReview"],
    mutationFn: submitReview,
  });

  const handleSubmit = () => {
    let dataToSend = {
      text: text,
      rating: rating,
    };
    mutate(
      { data: dataToSend, id: order_id, token: customer?.access_token },
      {
        onSuccess: (e) => {
          setRating(0);
          setText("");
          setShowModal(false);
        },
        onError: (e) => {
          console.log("e", e);
        },
      }
    );
  };

  return (
    <Dialog.Root open={showModal} onOpenChange={setShowModal}>
      {showButton && (
        <Dialog.Trigger asChild className="w-full lg:w-auto">
          <button
            onClick={() => setShowModal(true)}
            className="whitespace-nowrap text-[12px] px-5 py-3 bg-primary text-white font-medium rounded-md w-full lg:w-fit flex items-center justify-center gap-2"
          >
            Submit Review 
          </button>
        </Dialog.Trigger>
      )}
      <Dialog.Portal>
        <Dialog.Overlay className="fixed inset-0 bg-[#000000a4] animate-overlayShow" />
        <Dialog.Content className="border-2 bg-white border-primary fixed top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-[90vw] max-w-[698px] max-h-[85vh] p-[25px] rounded-[6px] bg-[var(--gray-1)] shadow-[var(--shadow-6)] animate-contentShow focus:outline-none">
          <Dialog.Title className="m-0 font-normal text-primary text-[25px] leading-5 text-center">
            Help Us Improve
          </Dialog.Title>
          <div className="h-[1px] w-full bg-primary mt-[25px]" />
          <p className="text-center mt-3 font-medium">Rate this product? *</p>
          <div className="flex items-center justify-between max-w-[90%] mx-auto">
            {[1, 2, 3, 4, 5].map((node) => (
              <button
                type="button"
                onClick={() => handleRatingClick(node)}
                key={node}
              >
                <Star
                  height={90}
                  width={90}
                  className={`${
                    rating >= node
                      ? "fill-orange-500 stroke-0"
                      : "fill-none stroke-orange-500 stroke-1"
                  }`}
                />
              </button>
            ))}
          </div>
          <div className="flex flex-col text-[15px] text-gray-500 mt-4">
            <label htmlFor="message" className="">
              How we can improve the product ?
            </label>
            <textarea
              value={text}
              required
              onChange={(e) => setText(e?.target?.value)}
              name="message"
              id="message"
              className="border border-black rounded-[20px] px-3 py-4 h-32 focus:outline-none mt-1"
            />
          </div>
          <div
            style={{
              display: "flex",
              marginTop: 25,
              justifyContent: "flex-end",
            }}
          >
            <button
              disabled={isPending}
              type="submit"
              onClick={handleSubmit}
              className={`w-full bg-primary text-white py-2 lg:py-5 rounded-full ${
                isPending && "opacity-50"
              }`}
            >
              Submit Revision
            </button>
          </div>
          <Dialog.Close asChild className="-top-3 -right-3 absolute">
            <button
              className="bg-primary rounded-full text-white p-1"
              aria-label="Close"
            >
              <X />
            </button>
          </Dialog.Close>
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  );
};

export default Review;
