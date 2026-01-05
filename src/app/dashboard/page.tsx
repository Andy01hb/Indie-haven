import { auth } from "@/auth";
import { redirect } from "next/navigation";
import { prisma } from "@/lib/prisma";
import Link from "next/link";
import { Button } from "@/components/ui/Button";
import { User, Package, Heart, Settings, Gamepad2, LogOut } from "lucide-react";
import Image from "next/image";
import { SignOutButton } from "@/components/auth/SignOutButton";
import { DashboardToast } from "./DashboardToast";

async function getOrders(userId: string) {
    return await prisma.order.findMany({
        where: { userId },
        include: {
            items: {
                include: { product: true }
            }
        },
        orderBy: { createdAt: 'desc' },
    });
}

// Define types to avoid any
interface LibraryGame {
    id: string
    title: string
    platform: string
    imageUrl: string | null
}

async function getLibrary(userId: string): Promise<LibraryGame[]> {
    // In a real app, this would query games owned by the user
    // For now we can derive it from completed orders
    const orders = await prisma.order.findMany({
        where: {
            userId,
            status: "COMPLETED"
        },
        include: {
            items: {
                include: { product: true }
            }
        }
    });

    // Flatten and dedup
    const games = new Map<string, LibraryGame>();
    orders.forEach(order => {
        order.items.forEach(item => {
            if (!games.has(item.productId)) {
                // We only need specific fields for the library view
                games.set(item.productId, {
                    id: item.product.id,
                    title: item.product.title,
                    platform: item.product.platform,
                    imageUrl: item.product.imageUrl
                });
            }
        });
    });

    return Array.from(games.values());
}

export default async function DashboardPage() {
    const session = await auth();
    if (!session?.user?.id) {
        redirect("/login?callbackUrl=/dashboard");
    }

    const orders = await getOrders(session.user.id);
    const library = await getLibrary(session.user.id);

    return (
        <div className="container mx-auto px-4 py-8 pt-24 min-h-screen">
            <DashboardToast />
            <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
                {/* Sidebar */}
                <div className="lg:col-span-1 space-y-6">
                    <div className="bg-dark-800 rounded-xl p-6 border border-white/10 shadow-lg">
                        <div className="flex flex-col items-center text-center space-y-4">
                            <div className="h-24 w-24 rounded-full bg-gradient-to-tr from-cyan-500 to-magenta-500 p-[2px]">
                                <div className="h-full w-full rounded-full bg-dark-900 flex items-center justify-center overflow-hidden">
                                    {session.user.image ? (
                                        <Image
                                            src={session.user.image}
                                            alt={session.user.name || "User"}
                                            width={96}
                                            height={96}
                                            className="h-full w-full object-cover"
                                        />
                                    ) : (
                                        <User className="h-10 w-10 text-light-400" />
                                    )}
                                </div>
                            </div>
                            <div>
                                <h2 className="font-orbitron font-bold text-xl text-light-100">{session.user.name}</h2>
                                <p className="text-sm text-light-400">{session.user.email}</p>
                            </div>
                        </div>

                        <div className="mt-8 space-y-2">
                            <Button variant="ghost" className="w-full justify-start gap-3 text-light-200 hover:text-cyan-400 hover:bg-white/5">
                                <User className="h-4 w-4" />
                                Profile
                            </Button>
                            <Button variant="ghost" className="w-full justify-start gap-3 text-light-200 hover:text-cyan-400 hover:bg-white/5">
                                <Gamepad2 className="h-4 w-4" />
                                My Library
                            </Button>
                            <Button variant="ghost" className="w-full justify-start gap-3 text-light-200 hover:text-cyan-400 hover:bg-white/5">
                                <Package className="h-4 w-4" />
                                Orders
                            </Button>
                            {/* <Button variant="ghost" className="w-full justify-start gap-3 text-light-200 hover:text-cyan-400 hover:bg-white/5">
                                <Heart className="h-4 w-4" />
                                Wishlist
                            </Button>
                            <Button variant="ghost" className="w-full justify-start gap-3 text-light-200 hover:text-cyan-400 hover:bg-white/5">
                                <Settings className="h-4 w-4" />
                                Settings
                            </Button> */}

                            <div className="pt-4 mt-4 border-t border-white/10">
                                <SignOutButton />
                            </div>
                        </div>
                    </div>
                </div>

                {/* Main Content */}
                <div className="lg:col-span-3 space-y-8">
                    {/* Stats / Welcome */}
                    <div className="bg-gradient-to-r from-dark-800 to-dark-700/50 rounded-xl p-8 border border-white/10">
                        <h1 className="font-orbitron text-2xl font-bold text-light-50 mb-2">
                            Welcome back, <span className="text-cyan-500">{session.user.name}</span>!
                        </h1>
                        <p className="text-light-400">Manage your account and view your gaming collection.</p>
                    </div>

                    {/* Recent Games / Library */}
                    <div>
                        <h3 className="font-orbitron text-xl font-bold text-light-100 mb-4 flex items-center gap-2">
                            <Gamepad2 className="h-5 w-5 text-magenta-500" />
                            My Library
                        </h3>
                        {library.length > 0 ? (
                            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                                {library.map((game: LibraryGame) => (
                                    <div key={game.id} className="group relative bg-dark-800 rounded-lg overflow-hidden border border-white/5 hover:border-cyan-500/50 transition-all">
                                        <div className="aspect-video relative">
                                            {game.imageUrl ? (
                                                <Image
                                                    src={game.imageUrl}
                                                    alt={game.title}
                                                    fill
                                                    className="object-cover"
                                                />
                                            ) : (
                                                <div className="w-full h-full bg-dark-900 flex items-center justify-center">
                                                    <Gamepad2 className="h-8 w-8 text-light-600" />
                                                </div>
                                            )}
                                        </div>
                                        <div className="p-4">
                                            <h4 className="font-bold text-light-100 truncate">{game.title}</h4>
                                            <p className="text-xs text-light-500 mt-1">{game.platform}</p>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        ) : (
                            <div className="bg-dark-800 rounded-lg p-8 text-center border border-white/5 border-dashed">
                                <Gamepad2 className="h-12 w-12 text-light-600 mx-auto mb-3" />
                                <h4 className="text-light-200 font-medium">No games yet</h4>
                                <p className="text-sm text-light-500 mb-4">Start building your collection today.</p>
                                <Button asChild variant="outline" className="border-cyan-500/50 text-cyan-400 hover:bg-cyan-950/30">
                                    <Link href="/catalog">Browse Store</Link>
                                </Button>
                            </div>
                        )}
                    </div>

                    {/* Recent Orders */}
                    <div>
                        <h3 className="font-orbitron text-xl font-bold text-light-100 mb-4 flex items-center gap-2">
                            <Package className="h-5 w-5 text-cyan-500" />
                            Recent Orders
                        </h3>
                        {orders.length > 0 ? (
                            <div className="bg-dark-800 rounded-xl border border-white/10 overflow-hidden">
                                <div className="divide-y divide-white/10">
                                    {orders.map((order) => (
                                        <div key={order.id} className="p-4 flex flex-col md:flex-row md:items-center justify-between gap-4">
                                            <div className="space-y-1">
                                                <p className="text-sm text-light-400">Order #{order.id.slice(-8)}</p>
                                                <p className="font-medium text-light-100">{new Date(order.createdAt).toLocaleDateString()}</p>
                                            </div>
                                            <div className="flex items-center gap-4">
                                                <span className={`px-2 py-1 rounded text-xs font-medium ${order.status === 'COMPLETED' ? 'bg-green-500/10 text-green-400' :
                                                    order.status === 'PENDING' ? 'bg-yellow-500/10 text-yellow-400' : 'bg-red-500/10 text-red-400'
                                                    }`}>
                                                    {order.status}
                                                </span>
                                                <span className="font-bold text-light-100">${Number(order.total).toFixed(2)}</span>
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        ) : (
                            <div className="bg-dark-800 rounded-lg p-8 text-center border border-white/5 border-dashed">
                                <p className="text-light-400">No orders found.</p>
                            </div>
                        )}
                    </div>
                </div>
            </div>
        </div>
    );
}
