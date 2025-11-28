import { forwardRef, type ForwardedRef, type TextareaHTMLAttributes } from "react";

interface TextInputProps extends TextareaHTMLAttributes<HTMLTextAreaElement> {
  className?: string;
}

const TextInput = forwardRef<HTMLTextAreaElement, TextInputProps>(
  ({ className = "", ...props }, ref: ForwardedRef<HTMLTextAreaElement>) => {
    return (
      <textarea
        className={`resize-none ${className}`}
        ref={ref}
        {...props}
      />
    );
  }
);

export default TextInput;