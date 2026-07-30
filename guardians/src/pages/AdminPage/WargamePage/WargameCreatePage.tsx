import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import styles from "./WargameCreatePage.module.css"
import Select from "react-select";

type Category = {
    id: number;
    name: string;
    description: string;
};

const WargameCreatePage = () => {
    const navigate = useNavigate();
    const [wargameData, setWargameData] = useState({
        title: "",
        description: "",
        difficulty: "",
        score: "",
        categoryId: null,
        dockerImageUrl: "",
        fileUrl: "",
        flag: "",
        creatorId: "",
    });
    const [categories, setCategories] = useState<Category[]>([]);

    useEffect(() => {
        axios.get(`${import.meta.env.VITE_API_BASE_URL}/api/wargames/categories`, { withCredentials: true })
            .then((res) => setCategories(res.data.result.data || []))
            .catch((err) => console.error("카테고리 목록 불러오기 실패:", err));
    }, []);

    const categoryOptions = categories.map((c) => ({ value: c.id, label: c.name }));

    const difficultyOptions = [
        { value: "EASY", label: "EASY" },
        { value: "MEDIUM", label: "MEDIUM" },
        { value: "HARD", label: "HARD" },
    ];

    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
        const { name, value } = e.target;
        setWargameData((prev) => ({ ...prev, [name]: value }));
    };


    type OptionType = {
        value: string | number;
        label: string;
    };

    const handleSelectChange = (field: string, selectedOption: OptionType | null) => {
        setWargameData((prev) => ({ ...prev, [field]: selectedOption?.value || "" }));
    };

    const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        try {
            const payload = {
                ...wargameData,
                creatorId: wargameData.creatorId ? Number(wargameData.creatorId) : null,
            };
            await axios.post(`${import.meta.env.VITE_API_BASE_URL}/api/wargames/admin`, payload, {
                withCredentials: true,
            });
            alert("워게임 등록 완료!");
            navigate("/admin/wargames"); // 등록 후 이동할 관리자 페이지
        } catch (err) {
            console.error("등록 실패:", err);
            alert("등록 실패. 다시 시도하세요.");
        }
    };

    return (
        <div className={styles.pageWrapper}>
            <div className={styles.mainContent}>
                <div className={styles.headerCard}>
                    <h2>🎮 워게임 등록</h2>
                </div>
                <form onSubmit={handleSubmit} style={{ display: "flex", flexDirection: "column", gap: "1rem" }}>
                    <input
                        type="text"
                        name="title"
                        placeholder="문제 제목"
                        value={wargameData.title}
                        onChange={handleChange}
                        className={styles.titleInput}
                        required
                    />
                    <textarea
                        name="description"
                        placeholder="문제 설명"
                        value={wargameData.description}
                        onChange={handleChange}
                        className={styles.editContentArea}
                        required
                        style={{ resize: "none", height: "5rem" }}
                    />
                    <Select
                        options={difficultyOptions}
                        placeholder="난이도 선택"
                        value={difficultyOptions.find(opt => opt.value === wargameData.difficulty)}
                        onChange={(selected) => handleSelectChange("difficulty", selected)}
                        isClearable
                    />
                    <input
                        type="number"
                        name="score"
                        placeholder="점수"
                        value={wargameData.score}
                        onChange={handleChange}
                        className={styles.titleInput}
                        required
                    />
                    <Select
                        options={categoryOptions}
                        placeholder="카테고리 선택"
                        value={categoryOptions.find(opt => opt.value === wargameData.categoryId)}
                        onChange={(selected) => handleSelectChange("categoryId", selected)}
                        isClearable
                    />
                    <input
                        type="text"
                        name="dockerImageUrl"
                        placeholder="도커 이미지 URL"
                        value={wargameData.dockerImageUrl}
                        onChange={handleChange}
                        className={styles.titleInput}
                        required
                    />
                    <input
                        type="url"
                        name="fileUrl"
                        placeholder="문제 파일 URL"
                        value={wargameData.fileUrl}
                        onChange={handleChange}
                        className={styles.titleInput}
                        required
                    />
                    <input
                        type="text"
                        name="flag"
                        placeholder="플래그"
                        value={wargameData.flag}
                        onChange={handleChange}
                        className={styles.titleInput}
                        required
                    />
                    <input
                        type="number"
                        name="creatorId"
                        placeholder="출제자 유저 ID (선택)"
                        value={wargameData.creatorId}
                        onChange={handleChange}
                        className={styles.titleInput}
                    />
                    <button type="submit" className={styles.submitBtn}>
                        등록하기
                    </button>
                </form>
            </div>
        </div>
    );
};

export default WargameCreatePage;