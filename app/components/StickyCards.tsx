"use client";

import Image from "next/image";

import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { useRef } from "react";

gsap.registerPlugin(ScrollTrigger);

export default function StickyCards() {
    const cards = [
        {
            index: 1,
            title: "Card 1",
            image: "/sticky-cards/image-1.jpg",
            description: "Lorem ipsum dolor sit amet consectetur adipisicing elit. Harum inventore ea laudantium voluptatum, corporis accusamus molestiae molestias.",
        },
        {
            index: 2,
            title: "Card 2",
            image: "/sticky-cards/image-2.jpg",
            description: "Lorem ipsum dolor sit amet consectetur adipisicing elit. Harum inventore ea laudantium voluptatum, corporis accusamus molestiae molestias.",
        },
        {
            index: 3,
            title: "Card 3",
            image: "/sticky-cards/image-3.jpg",
            description: "Lorem ipsum dolor sit amet consectetur adipisicing elit. Harum inventore ea laudantium voluptatum, corporis accusamus molestiae molestias.",
        },
        {
            index: 4,
            title: "Card 4",
            image: "/sticky-cards/image-4.jpg",
            description: "Lorem ipsum dolor sit amet consectetur adipisicing elit. Harum inventore ea laudantium voluptatum, corporis accusamus molestiae molestias.",
        },
    ];

    const cardsRef = useRef<HTMLDivElement>(null);

    useGSAP(() => {
        const cards = document.querySelectorAll(".sticky-card");
        cards.forEach((card, i) => {
            if (i < cards.length - 1) {
                ScrollTrigger.create({
                    trigger: card,
                    start: "top top",
                    endTrigger: cards[cards.length - 1],
                    end: "top top",
                    pin: true,
                    pinSpacing: false,
                });
            }
            if (i < cards.length - 1) {
                ScrollTrigger.create({
                    trigger: cards[i + 1],
                    start: "top bottom",
                    end: "top top",
                    onUpdate: (self) => {
                        const progress = self.progress;
                        const scale = 1 - progress * 0.25;
                        const rotation = progress * (i % 2 === 0 ? 5 : -5);
                        const afterOpacity = progress;

                        gsap.set(card, {
                            scale,
                            rotation,
                            "--after-opacity": afterOpacity,
                        });
                    }
                })
            }

        });
    }, { scope: cardsRef });
    return (
        <section className="sticky-cards bg-black" ref={cardsRef}>
            {cards.map((card: { index: number, title: string, image: string, description: string }) => (
                <div key={card.index} className="sticky-card relative flex  justify-center items-center h-screen w-full overflow-hidden px-4 py-16 bg-white">
                    <div className="sticky-card-index flex items-center justify-center flex-1 ">
                        <h2 className="text-5xl font-bold">{card.index}</h2>
                    </div>
                    <div className="sticky-card-content flex-1">
                        <div className="sticky-card-content-wrapper">
                            <h3 className="sticky-card-header text-2xl font-bold">
                                {card.title}
                            </h3>
                            <p className="sticky-card-description text-lg mt-4">
                                {card.description}
                            </p>
                            <div className="sticky-card-img">
                                <Image src={card.image} alt={card.title} width={1000} height={1000} className="object-cover w-full h-full" />
                            </div>
                        </div>
                    </div>
                </div>
            ))}
        </section>
    );
}