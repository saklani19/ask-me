type AssistantResponseProps = React.PropsWithChildren<
  React.HTMLAttributes<HTMLDivElement> & { isLoading?: boolean }
>;

function AssistantResponse({children, isLoading, ...props}: AssistantResponseProps) {
  return (
    <div className="max-w-fit mx-2 my-4 flex items-center gap-2" {...props}>
      {children}
      {isLoading && (
        <div className="inline-block w-4 h-4 border-2 border-neutral-400 border-t-transparent rounded-full animate-spin" />
      )}
    </div>
  );
}

export default AssistantResponse;