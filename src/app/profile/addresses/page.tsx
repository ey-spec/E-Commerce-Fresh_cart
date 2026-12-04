import { userAddress } from "@/api/services/getaddress.service";
import { Suspense } from "react";
import AddressList from './../_address/AddressList';




async function AddressesContent() {
    const addresses = await userAddress(); return <AddressList addresses={addresses} />;
}

export default function AddressesPage() {
    return (
        <Suspense
            fallback={
                <div className="py-20 text-center text-gray-500">
                    Loading addresses...
                </div>
            }
        >
            <AddressesContent />
        </Suspense>
    );
}