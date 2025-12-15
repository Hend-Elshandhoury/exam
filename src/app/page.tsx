import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  InputOTP,
  InputOTPGroup,
  InputOTPSlot,
} from "@/components/ui/input-otp";
import { InputPassword } from "@/components/ui/input-password";
import { Label } from "@/components/ui/label";
import { cn } from "@/lib/utils/tailwind-merge";

export default function Home() {
  return (
    <>
      <div className="p-4 space-y-4">
        <Button>Click me</Button>
        <div className="">
          <Label htmlFor="email" className="text-gray-700 mb-1 block">
            Email
          </Label>
          <Input
            type="email"
            id="email"
            placeholder="user@example.com"
            className={cn("w-full border border-gray-200  ")}
          />
        </div>
        <div className="flex justify-center">
          <InputOTP maxLength={6}>
            <InputOTPGroup>
              <InputOTPSlot index={0} />
            </InputOTPGroup>
            <InputOTPGroup>
              <InputOTPSlot index={1} />
            </InputOTPGroup>
            <InputOTPGroup>
              <InputOTPSlot index={2} />
            </InputOTPGroup>
            <InputOTPGroup>
              <InputOTPSlot index={3} />
            </InputOTPGroup>
            <InputOTPGroup>
              <InputOTPSlot index={4} />
            </InputOTPGroup>
            <InputOTPGroup>
              <InputOTPSlot index={5} />
            </InputOTPGroup>
          </InputOTP>
        </div>
        <InputPassword
          type="password"
          id="password"
          placeholder="*********"
          className={cn("w-full border border-gray-200  ")}
        />
        hhhhhh
      </div>
    </>
  );
}
