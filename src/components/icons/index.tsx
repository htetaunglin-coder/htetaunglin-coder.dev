import { Moon, Sun } from "lucide-react";
import Image from "next/image";

import { cn } from "@/lib/utils";
import zustandIcon from "./zustand.webp";

export type IconProps = React.HTMLAttributes<SVGElement>;

export const Icons = {
  sun: Sun,
  moon: Moon,
  facebook: (props: IconProps) => (
    <svg
      fill="none"
      height="1em"
      stroke="currentColor"
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth="2"
      viewBox="0 0 24 24"
      width="1em"
      xmlns="http://www.w3.org/2000/svg"
      {...props}
    >
      <title>Facebook</title>
      <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
    </svg>
  ),
  youtube: (props: IconProps) => (
    <svg
      fill="none"
      height="1em"
      stroke="currentColor"
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth="2"
      viewBox="0 0 24 24"
      width="1em"
      xmlns="http://www.w3.org/2000/svg"
      {...props}
    >
      <title>Youtube</title>
      <path d="M2.5 17a24.12 24.12 0 0 1 0-10 2 2 0 0 1 1.4-1.4 49.56 49.56 0 0 1 16.2 0A2 2 0 0 1 21.5 7a24.12 24.12 0 0 1 0 10 2 2 0 0 1-1.4 1.4 49.55 49.55 0 0 1-16.2 0A2 2 0 0 1 2.5 17" />
      <path d="m10 15 5-3-5-3z" />
    </svg>
  ),
  linkedin: (props: IconProps) => (
    <svg
      fill="none"
      height="1em"
      stroke="currentColor"
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth="2"
      viewBox="0 0 24 24"
      width="1em"
      xmlns="http://www.w3.org/2000/svg"
      {...props}
    >
      <title>Linkedin</title>
      <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
      <rect height="12" width="4" x="2" y="9" />
      <circle cx="4" cy="4" r="2" />
    </svg>
  ),
  x: (props: IconProps) => (
    <svg
      fill="currentColor"
      height="1em"
      viewBox="0 0 24 24"
      width="1em"
      xmlns="http://www.w3.org/2000/svg"
      {...props}
    >
      <title>X</title>
      <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
    </svg>
  ),
  github: (props: IconProps) => (
    <svg
      fill="none"
      height="1em"
      stroke="currentColor"
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth="2"
      viewBox="0 0 24 24"
      width="1em"
      xmlns="http://www.w3.org/2000/svg"
      {...props}
    >
      <title>Github</title>
      <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4" />
      <path d="M9 18c-4.51 2-5-2-7-2" />
    </svg>
  ),
  react: ({ className, ...props }: IconProps) => (
    <svg
      className={cn("text-[#0095bf] dark:text-[#00d8ff]", className)}
      fill="none"
      height="1em"
      viewBox="0 0 24 24"
      width="1em"
      xmlns="http://www.w3.org/2000/svg"
      {...props}
    >
      <title>React</title>
      <path
        d="M19.572 8.323a16 16 0 0 0-.757-.239q.064-.261.117-.516c.573-2.78.198-5.019-1.08-5.756-1.226-.707-3.231.03-5.256 1.792q-.293.256-.585.537a14 14 0 0 0-.39-.36C9.5 1.898 7.372 1.104 6.095 1.844 4.87 2.552 4.507 4.657 5.023 7.29q.075.383.174.779-.452.128-.87.273C1.839 9.211.25 10.57.25 11.98c0 1.457 1.706 2.917 4.297 3.803q.308.105.636.199-.107.43-.185.839c-.491 2.588-.108 4.644 1.114 5.348 1.262.728 3.38-.02 5.441-1.822q.244-.215.49-.452.32.306.636.58c1.997 1.718 3.97 2.412 5.19 1.706 1.26-.73 1.67-2.938 1.138-5.625q-.061-.307-.14-.628.223-.067.436-.136c2.694-.893 4.447-2.336 4.447-3.812 0-1.415-1.64-2.784-4.178-3.657m-.585 6.516q-.193.063-.394.123a24 24 0 0 0-1.19-2.977 24 24 0 0 0 1.143-2.933q.36.105.699.22c2.175.749 3.501 1.855 3.501 2.708 0 .909-1.432 2.088-3.759 2.859m-.965 1.912c.235 1.188.269 2.262.113 3.102-.14.754-.421 1.257-.77 1.459-.74.428-2.324-.129-4.032-1.599a14 14 0 0 1-.59-.538 24 24 0 0 0 1.97-2.502c1.135-.1 2.209-.265 3.182-.49q.072.29.127.568m-9.76 4.487c-.724.255-1.3.263-1.649.062-.74-.428-1.049-2.078-.629-4.292q.073-.381.172-.78a24 24 0 0 0 3.167.458c.65.915 1.33 1.756 2.017 2.492q-.226.218-.448.413c-.911.797-1.825 1.362-2.63 1.647m-3.39-6.405c-1.146-.391-2.092-.9-2.741-1.456-.583-.5-.877-.995-.877-1.397 0-.855 1.276-1.947 3.403-2.689q.389-.135.81-.254c.293.956.68 1.956 1.145 2.968a24.5 24.5 0 0 0-1.16 3.01q-.3-.087-.58-.182M6.008 7.1c-.441-2.258-.148-3.96.59-4.387.786-.456 2.525.193 4.357 1.82q.176.156.353.326a24 24 0 0 0-2.002 2.477 25 25 0 0 0-3.136.487 15 15 0 0 1-.162-.723m10.137 2.503a32 32 0 0 0-.715-1.176c.75.095 1.469.22 2.143.375a21 21 0 0 1-.752 2.023 35 35 0 0 0-.676-1.222m-4.134-4.027a22 22 0 0 1 1.383 1.67 30 30 0 0 0-2.777-.001 22 22 0 0 1 1.394-1.669m-4.16 4.033q-.349.606-.663 1.216A22 22 0 0 1 6.44 8.79a23 23 0 0 1 2.13-.365q-.37.577-.72 1.183m.742 6a21 21 0 0 1-2.166-.349c.208-.67.463-1.366.762-2.074a30 30 0 0 0 1.404 2.423m3.446 2.848a23 23 0 0 1-1.414-1.692q.675.027 1.375.027.72 0 1.419-.032-.689.935-1.38 1.697m4.792-5.307c.314.716.579 1.408.789 2.067a22 22 0 0 1-2.192.374q.366-.58.721-1.196.36-.623.682-1.245m-1.552.743a33 33 0 0 1-1.127 1.82c-.697.05-1.418.075-2.152.075q-1.098 0-2.128-.067a28.5 28.5 0 0 1-2.15-3.716 28 28 0 0 1 2.14-3.708 28.4 28.4 0 0 1 4.282 0 33 33 0 0 1 2.145 3.693q-.459.947-1.01 1.903m2.071-11.21c.787.453 1.093 2.284.599 4.684q-.048.23-.106.467a24 24 0 0 0-3.142-.496 24 24 0 0 0-1.986-2.48q.27-.261.54-.495c1.735-1.51 3.357-2.106 4.095-1.68M12 9.882a2.098 2.098 0 1 1 0 4.197 2.098 2.098 0 0 1 0-4.197"
        fill="currentColor"
        strokeWidth="0.25"
      />
    </svg>
  ),
  nextjs: (props: IconProps) => (
    <svg
      fill="none"
      height="1em"
      viewBox="0 0 96 96"
      width="1em"
      xmlns="http://www.w3.org/2000/svg"
      {...props}
    >
      <title>Nextjs</title>
      <mask
        height="94"
        id="a"
        maskUnits="userSpaceOnUse"
        style={{
          maskType: "luminance",
        }}
        width="94"
        x="1"
        y="1"
      >
        <path
          d="M48 95c25.9574 0 47-21.0426 47-47S73.9574 1 48 1 1 22.0426 1 48s21.0426 47 47 47Z"
          fill="#ffffff"
        />
      </mask>
      <g mask="url(#a)">
        <path
          d="M48 95c25.9574 0 47-21.0426 47-47S73.9574 1 48 1 1 22.0426 1 48s21.0426 47 47 47Z"
          fill="#000000"
        />
        <path
          d="M79.0766 83.2604 37.1077 29.2h-7.9075v37.5843h6.326V37.2336l38.5846 49.8521c1.7411-1.1651 3.3996-2.444 4.9658-3.8253Z"
          fill="url(#b)"
        />
        <path d="M67.3228 29.2h-6.2666v37.5999h6.2666V29.2Z" fill="url(#c)" />
      </g>
      <defs>
        <linearGradient
          gradientUnits="userSpaceOnUse"
          id="b"
          x1="2803.95"
          x2="4469.55"
          y1="3293.09"
          y2="5357.5"
        >
          <stop stopColor="#fff" />
          <stop offset="1" stopColor="#fff" stopOpacity="0" />
        </linearGradient>
        <linearGradient
          gradientUnits="userSpaceOnUse"
          id="c"
          x1="374.389"
          x2="363.893"
          y1="29.2"
          y2="2790.41"
        >
          <stop stopColor="#fff" />
          <stop offset="1" stopColor="#fff" stopOpacity="0" />
        </linearGradient>
      </defs>
    </svg>
  ),

  convex: (props: IconProps) => (
    <svg
      fill="none"
      height="1em"
      viewBox="31 31.5 122 125"
      width="1em"
      xmlns="http://www.w3.org/2000/svg"
      {...props}
    >
      <title>Convex</title>
      <path
        d="M108.092 130.021C126.258 128.003 143.385 118.323 152.815 102.167C148.349 142.128 104.653 167.385 68.9858 151.878C65.6992 150.453 62.8702 148.082 60.9288 145.034C52.9134 132.448 50.2786 116.433 54.0644 101.899C64.881 120.567 86.8748 132.01 108.092 130.021Z"
        fill="#F3B01C"
      />
      <path
        d="M53.4012 90.1735C46.0375 107.191 45.7186 127.114 54.7463 143.51C22.9759 119.608 23.3226 68.4578 54.358 44.7949C57.2286 42.6078 60.64 41.3097 64.2178 41.1121C78.9312 40.336 93.8804 46.0225 104.364 56.6193C83.0637 56.831 62.318 70.4756 53.4012 90.1735Z"
        fill="#8D2676"
      />
      <path
        d="M114.637 61.8552C103.89 46.8701 87.0686 36.6684 68.6387 36.358C104.264 20.1876 148.085 46.4045 152.856 85.1654C153.3 88.7635 152.717 92.4322 151.122 95.6775C144.466 109.195 132.124 119.679 117.702 123.559C128.269 103.96 126.965 80.0151 114.637 61.8552Z"
        fill="#EE342F"
      />
    </svg>
  ),

  typescript: (props: IconProps) => (
    <svg
      fill="none"
      height="1em"
      viewBox="0 0 24 24"
      width="1em"
      xmlns="http://www.w3.org/2000/svg"
      {...props}
    >
      <title>Typescript</title>
      <path
        d="M2.086.25h19.828c1.014 0 1.836.822 1.836 1.836v19.828a1.836 1.836 0 0 1-1.836 1.836H2.086A1.836 1.836 0 0 1 .25 21.914V2.086C.25 1.072 1.072.25 2.086.25"
        fill="#3178C6"
        strokeWidth="0.25"
      />
      <path
        d="M14.067 18.653v2.535q.618.317 1.463.476a9.6 9.6 0 0 0 1.78.158q.912 0 1.733-.174a4.3 4.3 0 0 0 1.44-.574q.617-.4.978-1.046.361-.645.361-1.597 0-.69-.206-1.208a2.8 2.8 0 0 0-.595-.923 4.4 4.4 0 0 0-.931-.725 10 10 0 0 0-1.226-.606q-.499-.206-.896-.4a4.5 4.5 0 0 1-.674-.397 1.7 1.7 0 0 1-.428-.427.9.9 0 0 1-.15-.511q0-.262.134-.472.135-.21.381-.36t.603-.234.793-.083q.316 0 .67.047a5.3 5.3 0 0 1 1.403.396q.337.15.623.349v-2.369a6.2 6.2 0 0 0-1.265-.329 10 10 0 0 0-1.574-.107q-.905 0-1.713.194-.81.195-1.423.606a3 3 0 0 0-.972 1.05q-.356.639-.356 1.526 0 1.133.654 1.933t1.986 1.355q.523.213.975.42.453.206.782.427.328.222.519.484a.99.99 0 0 1 .071 1.05q-.12.21-.36.364a2 2 0 0 1-.603.242q-.36.087-.845.087-.825 0-1.633-.29a4.9 4.9 0 0 1-1.499-.867m-4.226-6.31h3.26v-2.087H4.015v2.088h3.244v9.295h2.583z"
        fill="#ffffff"
        strokeWidth="0.25"
      />
    </svg>
  ),
  tailwindcss: (props: IconProps) => (
    <svg
      fill="#2298bd"
      height="1em"
      stroke="currentColor"
      strokeWidth="0"
      viewBox="0 0 24 24"
      width="1em"
      xmlns="http://www.w3.org/2000/svg"
      {...props}
    >
      <title>TailwindCss</title>
      <path d="M11.9996 4.85999C8.82628 4.85999 6.84294 6.44665 6.04961 9.61999C7.23961 8.03332 8.62794 7.43832 10.2146 7.83499C11.12 8.06109 11.7666 8.71757 12.4835 9.44545C13.6507 10.6295 15.0004 12 17.9496 12C21.1229 12 23.1063 10.4133 23.8996 7.23998C22.7096 8.82665 21.3213 9.42165 19.7346 9.02499C18.8292 8.79889 18.1827 8.1424 17.4657 7.41452C16.2995 6.23047 14.9498 4.85999 11.9996 4.85999ZM6.04961 12C2.87628 12 0.892943 13.5867 0.0996094 16.76C1.28961 15.1733 2.67794 14.5783 4.26461 14.975C5.17 15.2011 5.81657 15.8576 6.53354 16.5855C7.70073 17.7695 9.05039 19.14 11.9996 19.14C15.1729 19.14 17.1563 17.5533 17.9496 14.38C16.7596 15.9667 15.3713 16.5617 13.7846 16.165C12.8792 15.9389 12.2326 15.2824 11.5157 14.5545C10.3495 13.3705 8.99982 12 6.04961 12Z" />
    </svg>
  ),
  radixui: (props: IconProps) => (
    <svg
      fill="currentColor"
      height="1em"
      role="img"
      stroke="currentColor"
      strokeWidth="0"
      viewBox="0 0 24 24"
      width="1em"
      xmlns="http://www.w3.org/2000/svg"
      {...props}
    >
      <title>RadixUI</title>
      <path d="M11.52 24a7.68 7.68 0 0 1-7.68-7.68 7.68 7.68 0 0 1 7.68-7.68V24Zm0-24v7.68H3.84V0h7.68Zm4.8 7.68a3.84 3.84 0 1 1 0-7.68 3.84 3.84 0 0 1 0 7.68Z" />
    </svg>
  ),
  reactQuery: (props: IconProps) => (
    <svg
      fill="none"
      height="1em"
      viewBox="0 0 24 24"
      width="1em"
      xmlns="http://www.w3.org/2000/svg"
      {...props}
    >
      <title>React Query</title>
      <path
        d="m14.752 14.555-.45.783a.76.76 0 0 1-.66.381H10.19a.76.76 0 0 1-.66-.38l-.45-.784zm1.262-2.19-.795 1.38H8.612l-.795-1.38zm-.766-2.143.767 1.331h-8.2l.768-1.331zm-1.606-2.026a.76.76 0 0 1 .66.381l.48.833H9.05l.48-.833a.76.76 0 0 1 .659-.381z"
        fill="#00435b"
        strokeWidth="0.25"
      />
      <path
        d="M5.163 7.833c-.382-1.855-.464-3.278-.217-4.31.147-.615.416-1.116.825-1.478.431-.382.977-.569 1.59-.569 1.012 0 2.075.461 3.211 1.337q.696.537 1.444 1.293.06-.077.135-.144c1.413-1.259 2.602-2.04 3.619-2.342.604-.18 1.172-.197 1.69-.023.545.184.98.564 1.287 1.096.506.877.64 2.03.45 3.454q-.115.87-.393 1.898.105.013.21.047c1.792.594 3.06 1.233 3.829 1.963.457.434.755.917.863 1.452.114.565.003 1.132-.303 1.663-.506.877-1.435 1.568-2.759 2.115q-.797.33-1.805.598.045.105.07.22c.383 1.855.465 3.278.218 4.31-.147.615-.416 1.116-.825 1.478-.432.382-.977.57-1.59.57-1.012 0-2.075-.462-3.212-1.338a15 15 0 0 1-1.46-1.31 1 1 0 0 1-.191.225c-1.412 1.259-2.602 2.04-3.619 2.342-.604.18-1.172.197-1.69.023-.545-.184-.98-.564-1.287-1.096-.506-.877-.64-2.03-.45-3.455q.119-.9.414-1.972a1 1 0 0 1-.23-.05c-1.793-.593-3.062-1.232-3.83-1.961-.457-.435-.755-.918-.863-1.453-.114-.565-.003-1.132.303-1.663.506-.876 1.435-1.568 2.759-2.115q.82-.338 1.865-.614a1 1 0 0 1-.058-.191"
        fill="#002b3b"
        strokeWidth="0.25"
      />
      <path
        d="M17.659 16.285a.34.34 0 0 1 .389.258l.002.01.019.1q.924 4.857-1.302 4.857-2.177 0-5.544-4.145a.338.338 0 0 1 .255-.551h.129q1.416.009 2.754-.098a35 35 0 0 0 3.298-.43m-10.19-2.447.006.01.06.103q.713 1.239 1.485 2.352a35 35 0 0 0 2.046 2.654.34.34 0 0 1-.029.467l-.008.008-.076.065q-3.76 3.222-4.888 1.287-1.104-1.895.8-6.89a.338.338 0 0 1 .604-.056M18.931 9.06l.01.004.095.032q4.64 1.615 3.526 3.549-1.09 1.89-6.338 2.754a.338.338 0 0 1-.346-.505q.751-1.279 1.354-2.544a35 35 0 0 0 1.282-3.082.34.34 0 0 1 .407-.21zM8 8.517a.34.34 0 0 1 .121.463q-.751 1.279-1.354 2.545a35 35 0 0 0-1.282 3.081.34.34 0 0 1-.417.208l-.01-.004-.095-.032q-4.641-1.615-3.526-3.549 1.09-1.89 6.338-2.754a.34.34 0 0 1 .226.042m9.934-5.3q1.104 1.894-.8 6.888a.338.338 0 0 1-.605.057l-.005-.01-.06-.103q-.713-1.239-1.485-2.352a35 35 0 0 0-2.046-2.655.34.34 0 0 1 .028-.466l.009-.008.076-.065q3.76-3.222 4.888-1.287m-10.576-.77q2.178 0 5.544 4.146a.338.338 0 0 1-.255.55h-.128a33 33 0 0 0-2.755.099 35 35 0 0 0-3.297.43.34.34 0 0 1-.389-.258l-.002-.01-.02-.099Q5.135 2.448 7.36 2.448"
        fill="#ff4154"
        strokeWidth="0.25"
      />
      <path
        d="M10.466 8.238h2.899c.424 0 .815.227 1.026.595l1.456 2.536c.21.365.21.813 0 1.178l-1.456 2.536a1.18 1.18 0 0 1-1.026.594h-2.899c-.423 0-.815-.226-1.026-.594l-1.455-2.536a1.18 1.18 0 0 1 0-1.178L9.44 8.833a1.18 1.18 0 0 1 1.026-.595m2.457.766c.424 0 .816.227 1.027.595l1.015 1.77c.209.365.209.813 0 1.177l-1.015 1.77a1.18 1.18 0 0 1-1.027.596h-2.015c-.424 0-.816-.227-1.027-.595l-1.014-1.77a1.18 1.18 0 0 1 0-1.178L9.88 9.6a1.18 1.18 0 0 1 1.027-.595zm-.476.837h-1.063c-.423 0-.815.226-1.026.594l-.536.933c-.21.365-.21.814 0 1.18l.536.933c.211.367.603.594 1.026.594h1.063c.424 0 .815-.227 1.026-.594l.536-.934c.21-.365.21-.814 0-1.179l-.536-.933a1.18 1.18 0 0 0-1.026-.594m-.458.801c.423 0 .814.226 1.025.593l.076.132c.21.366.21.816 0 1.181l-.076.132a1.18 1.18 0 0 1-1.025.593h-.146c-.424 0-.815-.226-1.026-.593l-.076-.132a1.18 1.18 0 0 1 0-1.18l.076-.133a1.18 1.18 0 0 1 1.026-.593zm-.073.79a.527.527 0 1 0 0 1.053.527.527 0 0 0 0-1.053m-4.27.526h.948Z"
        fill="#ffd94c"
        strokeWidth="0.25"
      />
    </svg>
  ),

  storybook: (props: IconProps) => (
    <svg
      fill="#FF4785"
      height="1em"
      role="img"
      stroke="currentColor"
      strokeWidth="0"
      viewBox="0 0 24 24"
      width="1em"
      xmlns="http://www.w3.org/2000/svg"
      {...props}
    >
      <title>Storybook</title>
      <path d="M16.71.243l-.12 2.71a.18.18 0 00.29.15l1.06-.8.9.7a.18.18 0 00.28-.14l-.1-2.76 1.33-.1a1.2 1.2 0 011.279 1.2v21.596a1.2 1.2 0 01-1.26 1.2l-16.096-.72a1.2 1.2 0 01-1.15-1.16l-.75-19.797a1.2 1.2 0 011.13-1.27L16.7.222zM13.64 9.3c0 .47 3.16.24 3.59-.08 0-3.2-1.72-4.89-4.859-4.89-3.15 0-4.899 1.72-4.899 4.29 0 4.45 5.999 4.53 5.999 6.959 0 .7-.32 1.1-1.05 1.1-.96 0-1.35-.49-1.3-2.16 0-.36-3.649-.48-3.769 0-.27 4.03 2.23 5.2 5.099 5.2 2.79 0 4.969-1.49 4.969-4.18 0-4.77-6.099-4.64-6.099-6.999 0-.97.72-1.1 1.13-1.1.45 0 1.25.07 1.19 1.87z" />
    </svg>
  ),

  // A file, not inline SVG: the traced logo is 200 KB of paths, which buried the
  // page text for agents that read the raw HTML.
  zustand: ({ className }: IconProps) => (
    <Image
      alt="Zustand"
      className={cn("size-4", className)}
      src={zustandIcon}
      unoptimized
    />
  ),

  framerMotion: (props: IconProps) => (
    <svg
      height="1em"
      viewBox="0 0 120 120"
      width="1em"
      xmlns="http://www.w3.org/2000/svg"
      {...props}
    >
      <title>Framer Motion</title>
      <rect
        fill="rgb(255, 243, 18)"
        height="120"
        rx="24"
        ry="24"
        width="120"
        x="0"
        y="0"
      />

      <g transform="translate(60,60) scale(4) translate(-12,-4.5)">
        <path
          d="M 9.062 0 L 4.32 8.992 L 0 8.992 L 3.703 1.971 C 4.277 0.882 5.709 0 6.902 0 Z M 19.656 2.248 C 19.656 1.006 20.623 0 21.816 0 C 23.009 0 23.976 1.006 23.976 2.248 C 23.976 3.49 23.009 4.496 21.816 4.496 C 20.623 4.496 19.656 3.49 19.656 2.248 Z M 9.872 0 L 14.192 0 L 9.45 8.992 L 5.13 8.992 Z M 14.974 0 L 19.294 0 L 15.592 7.021 C 15.018 8.11 13.585 8.992 12.392 8.992 L 10.232 8.992 Z"
          fill="#000"
        />
      </g>
    </svg>
  ),

  figma: (props: IconProps) => (
    <svg
      height="1em"
      viewBox="0 0 128 128"
      width="1em"
      xmlns="http://www.w3.org/2000/svg"
      {...props}
    >
      <title>Figma</title>
      <path
        d="M45.5 129c11.9 0 21.5-9.6 21.5-21.5V86H45.5C33.6 86 24 95.6 24 107.5S33.6 129 45.5 129zm0 0"
        fill="#0acf83"
      />
      <path
        d="M24 64.5C24 52.6 33.6 43 45.5 43H67v43H45.5C33.6 86 24 76.4 24 64.5zm0 0"
        fill="#a259ff"
      />
      <path
        d="M24 21.5C24 9.6 33.6 0 45.5 0H67v43H45.5C33.6 43 24 33.4 24 21.5zm0 0"
        fill="#f24e1e"
      />
      <path
        d="M67 0h21.5C100.4 0 110 9.6 110 21.5S100.4 43 88.5 43H67zm0 0"
        fill="#ff7262"
      />
      <path
        d="M110 64.5c0 11.9-9.6 21.5-21.5 21.5S67 76.4 67 64.5 76.6 43 88.5 43 110 52.6 110 64.5zm0 0"
        fill="#1abcfe"
      />
    </svg>
  ),

  mijnui: (props: IconProps) => (
    <svg
      fill="currentColor"
      height="1em"
      viewBox="0 0 65 69"
      width="1em"
      xmlns="http://www.w3.org/2000/svg"
      {...props}
    >
      <title>Mijn UI</title>
      <path
        d="M29.5909 5.97315C29.5909 7.51623 28.9779 8.9961 27.8868 10.0872L22.9207 15.0534C21.0881 16.886 17.9545 15.588 17.9545 12.9963V10.7931C17.9545 9.25001 18.5675 7.77013 19.6586 6.67901L24.6248 1.71288C26.4574 -0.119741 29.5909 1.1782 29.5909 3.76992V5.97315Z"
        fill="currentColor"
      />
      <path
        d="M0.5 28.2476C0.5 26.7046 1.11298 25.2247 2.2041 24.1336L7.17023 19.1674C9.00286 17.3348 12.1364 18.6327 12.1364 21.2245V28.1443C12.1364 29.4401 13.7031 30.0891 14.6194 29.1728L24.6248 19.1674C26.4574 17.3348 29.5909 18.6327 29.5909 21.2245V38.3261C29.5909 39.0852 30.5087 39.4653 31.0455 38.9286C31.5822 38.3918 32.5 38.772 32.5 39.5311V39.6399C32.5 40.1158 32.311 40.5722 31.9745 40.9087L22.9207 49.9625C21.088 51.7951 17.9545 50.4971 17.9545 47.9054V32.2583C17.9545 30.9625 16.3878 30.3135 15.4715 31.2298L12.9884 33.7129C12.4429 34.2584 12.1364 34.9984 12.1364 35.7699V40.8822C12.1364 42.4253 11.5234 43.9052 10.4323 44.9963L5.46613 49.9624C3.63351 51.7951 0.5 50.4971 0.5 47.9054V28.2476Z"
        fill="currentColor"
      />
      <path
        d="M64.5 21.2245C64.5 18.6327 61.3665 17.3348 59.5339 19.1674L49.5285 29.1728C48.6122 30.0891 47.0455 29.4401 47.0455 28.1443V21.2245C47.0455 18.6327 43.912 17.3348 42.0793 19.1674L33.0255 28.2212C32.689 28.5577 32.5 29.0141 32.5 29.49V29.5988C32.5 30.3579 33.4178 30.7381 33.9545 30.2013C34.4913 29.6645 35.4091 30.0447 35.4091 30.8038V52.0195L31.6479 55.7806C30.8888 56.5397 29.5909 56.0021 29.5909 54.9286C29.5909 52.7815 26.995 51.7063 25.4768 53.2245L19.6586 59.0427C18.5675 60.1338 17.9545 61.6137 17.9545 63.1567V65.36C17.9545 67.9517 21.088 69.2496 22.9207 67.417L45.3414 44.9963C46.4325 43.9052 47.0455 42.4253 47.0455 40.8822V35.7699C47.0455 34.9984 47.3519 34.2584 47.8975 33.7129L50.3806 31.2298C51.2969 30.3135 52.8636 30.9625 52.8636 32.2583V47.9054C52.8636 50.4971 55.9971 51.7951 57.8298 49.9625L62.7959 44.9963C63.887 43.9052 64.5 42.4253 64.5 40.8822V21.2245Z"
        fill="currentColor"
      />
      <path
        d="M35.4091 12.9963C35.4091 15.588 38.5426 16.886 40.3752 15.0534L45.3414 10.0872C46.4325 8.9961 47.0455 7.51623 47.0455 5.97315V3.76992C47.0455 1.1782 43.912 -0.119745 42.0793 1.71288L37.1132 6.67901C36.0221 7.77013 35.4091 9.25001 35.4091 10.7931V12.9963Z"
        fill="currentColor"
      />
    </svg>
  ),

  fumadocs: (props: IconProps) => (
    <svg
      height="1em"
      viewBox="0 0 256 256"
      width="1em"
      xmlns="http://www.w3.org/2000/svg"
      {...props}
    >
      <title>Fumadocs</title>
      <image
        height="100%"
        href="data:image/png;base64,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"
        width="100%"
      />
    </svg>
  ),
};
