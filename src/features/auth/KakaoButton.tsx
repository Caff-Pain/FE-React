// 카카오 로그인 버튼. 색과 글자는 카카오 로그인 안내를 따른다
export function KakaoButton({
  label,
  busy = false,
  onClick,
}: {
  label: string;
  busy?: boolean;
  onClick: () => void;
}) {
  return (
    <button
      type="button"
      disabled={busy}
      onClick={onClick}
      className="flex min-h-14 w-full items-center justify-center gap-2 rounded bg-[#fee500] px-5 text-lg font-bold text-black/85 hover:brightness-95 disabled:opacity-60"
    >
      <svg viewBox="0 0 24 24" className="size-6" fill="currentColor" aria-hidden="true">
        <path d="M12 3.500C6.500 3.500 2 7 2 11.300c0 2.800 1.900 5.200 4.700 6.600L5.800 21.500l4.300-2.700c.6.1 1.200.1 1.900.1 5.500 0 10-3.400 10-7.600S17.500 3.500 12 3.500z" />
      </svg>
      {busy ? "확인하고 있어요" : label}
    </button>
  );
}
