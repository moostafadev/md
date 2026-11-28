export function ThemeInit() {
  return (
    <script
      dangerouslySetInnerHTML={{
        __html: `(()=>{const r=document.documentElement;let t="system";try{const v=localStorage.getItem("md-theme");if(v==="light"||v==="dark"||v==="system")t=v}catch{}const d=t==="system"?matchMedia("(prefers-color-scheme: dark)").matches:t==="dark";const x=d?"dark":"light";r.classList.toggle("dark",d);r.dataset.theme=x;r.style.colorScheme=x})()`,
      }}
    />
  );
}
