type AssistantResponseProps = React.PropsWithChildren<
  React.HTMLAttributes<HTMLDivElement>
>;

function AssistantResponse({children, ...props}: AssistantResponseProps) {
  //
  return (
    <div
      className="max-w-fit mx-2 my-4"
      {...props}
    >
      {children}
    </div>
  );
}

export default AssistantResponse;