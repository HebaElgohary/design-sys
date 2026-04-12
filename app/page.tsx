import Input from "@/src/components/atoms/Input";

export default function Home() {
  return (
    <div className="flex flex-col flex-1 items-center justify-center bg-zinc-50 font-sans dark:bg-black">
    home page
    
    <Input  name="name" placeholder="Enter your name please" />
    </div>
  );
}
