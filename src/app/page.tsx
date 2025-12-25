"use client";
import { Button } from "@/components/ui/button";
import Link from "next/link";

const page = () => {
  return (
    <div className="h-full w-full gap-4 flex flex-col items-center justify-center p-[7.5%]">
      <h1 className="text-4xl font-bold">Welcome to the Omnivas API</h1>
      <p className="max-w-2xl text-center text-xl">
        Our Communications API provides a unified platform for sending SMS,
        delivering data bundles, sending transactional and bulk emails, and
        generating secure one-time passwords (OTP). Built for reliability and
        scale, the API enables businesses to automate customer communications,
        enhance security, and deliver value-added services through a single,
        consistent integration. Whether you’re engaging users, verifying
        identities, or powering critical notifications, our APIs are designed to
        be fast, secure, and easy to integrate into any application.
      </p>
      {/* <h2 className="text-2xl font-bold">Communications, Simplified.</h2> */}
      <Link href="/docs">
        <Button
          className="w-[200px] h-[50px] font-semibold text-lg"
          variant="default"
        >
          Get Started
        </Button>
      </Link>
    </div>
  );
};

export default page;
