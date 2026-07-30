import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import axios from "axios";
import WargameTable from "./WargameTable";

type CreatorWargame = {
    id: number;
    title: string;
    categoryName: string;
    difficulty: string;
    solved: boolean;
    bookmarked: boolean;
    likeCount: number;
    score: number;
    creatorId: number | null;
    creatorUsername: string | null;
    creatorProfileImageUrl: string | null;
};

const API_BASE = import.meta.env.VITE_API_BASE_URL;

function WargameCreatorPage() {
    const { creatorId } = useParams();
    const navigate = useNavigate();
    const [wargames, setWargames] = useState<CreatorWargame[]>([]);
    const [creatorUsername, setCreatorUsername] = useState<string | null>(null);
    const [notFound, setNotFound] = useState(false);
    const [isLoading, setIsLoading] = useState(true);

    useEffect(() => {
        if (!creatorId) return;
        setIsLoading(true);
        setNotFound(false);
        axios.get(`${API_BASE}/api/wargames/creator/${creatorId}`, { withCredentials: true })
            .then((res) => {
                const data: CreatorWargame[] = res.data.result.data || [];
                setWargames(data);
                setCreatorUsername(data[0]?.creatorUsername ?? null);
            })
            .catch((err) => {
                if (axios.isAxiosError(err) && err.response?.status === 404) {
                    setNotFound(true);
                } else {
                    console.error("출제자 워게임 목록 불러오기 실패", err);
                }
            })
            .finally(() => setIsLoading(false));
    }, [creatorId]);

    if (isLoading) return <p style={{ padding: "3rem" }}>로딩 중...</p>;

    if (notFound) {
        return (
            <div style={{ padding: "3rem", textAlign: "center" }}>
                <p>존재하지 않는 사용자입니다.</p>
                <button onClick={() => navigate("/wargame")} style={{ marginTop: "1rem" }}>
                    워게임 목록으로 돌아가기
                </button>
            </div>
        );
    }

    return (
        <div style={{ padding: "2rem 1rem", display: "flex", justifyContent: "center" }}>
            <div style={{ maxWidth: "1200px", width: "100%" }}>
                <h2 style={{ marginBottom: "1.5rem" }}>
                    {creatorUsername ? `${creatorUsername}님이 출제한 워게임` : "출제한 워게임"}
                </h2>
                {wargames.length === 0 ? (
                    <p style={{ padding: "1rem", color: "#888" }}>출제한 워게임이 없습니다.</p>
                ) : (
                    <WargameTable data={wargames} />
                )}
            </div>
        </div>
    );
}

export default WargameCreatorPage;
