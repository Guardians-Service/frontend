import { useEffect, useState } from "react";

type CountdownState = {
    display: string;
    isExpired: boolean;
};

const IDLE_STATE: CountdownState = { display: "--:--", isExpired: false };

const formatRemaining = (remainingSeconds: number): string => {
    const totalSeconds = Math.floor(remainingSeconds);
    const minutes = Math.floor(totalSeconds / 60);
    const seconds = totalSeconds % 60;
    return `${String(minutes).padStart(2, "0")}:${String(seconds).padStart(2, "0")}`;
};

const computeState = (expiresAt: string): CountdownState => {
    const ts = new Date(expiresAt).getTime();
    if (Number.isNaN(ts)) {
        return IDLE_STATE;
    }
    const remainingSeconds = Math.max(0, (ts - Date.now()) / 1000);
    return {
        display: formatRemaining(remainingSeconds),
        isExpired: remainingSeconds <= 0,
    };
};

export function useCountdown(expiresAt: string | null | undefined): CountdownState {
    const [state, setState] = useState<CountdownState>(() =>
        expiresAt ? computeState(expiresAt) : IDLE_STATE
    );

    useEffect(() => {
        if (!expiresAt) {
            setState(IDLE_STATE);
            return;
        }

        setState(computeState(expiresAt));
        const interval = setInterval(() => {
            setState(computeState(expiresAt));
        }, 1000);

        return () => clearInterval(interval);
    }, [expiresAt]);

    return state;
}
