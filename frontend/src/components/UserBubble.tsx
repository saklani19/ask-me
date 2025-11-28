
type UserBubbleProps = React.PropsWithChildren<
  React.HTMLAttributes<HTMLDivElement>
>;

function UserBubble({children, ...props}: UserBubbleProps) {
  //
  return (
    <div 
      className="bg-neutral-700 p-3 mx-1 my-2 rounded-xl ml-auto max-w-fit" 
      {...props}
    >
    {children}
    </div>
  );
}

export default UserBubble;