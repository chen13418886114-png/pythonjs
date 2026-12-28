"""Automatic recognition for the numeric image-selection login captcha."""

from __future__ import annotations

import base64
import io
import re
from functools import lru_cache
from typing import Sequence

import ddddocr
from PIL import Image, ImageOps


@lru_cache(maxsize=1)
def _ocr() -> ddddocr.DdddOcr:
    return ddddocr.DdddOcr(show_ad=False)


def _image_bytes(data_url: str) -> bytes:
    match = re.fullmatch(r"data:image/[^;]+;base64,(.+)", data_url, re.S)
    if not match:
        raise ValueError("captcha image is not a base64 data URL")
    return base64.b64decode(match.group(1), validate=True)


def _edit_distance(left: str, right: str) -> int:
    row = list(range(len(right) + 1))
    for index, char in enumerate(left, 1):
        next_row = [index]
        for other_index, other in enumerate(right, 1):
            next_row.append(min(next_row[-1] + 1, row[other_index] + 1,
                                row[other_index - 1] + (char != other)))
        row = next_row
    return row[-1]


def solve_numeric_captcha(target: str, images: Sequence[str]) -> list[int]:
    """Return one-based positions whose recognized number equals target."""
    expected = re.sub(r"\D", "", target)
    if not expected:
        raise ValueError(f"invalid captcha target: {target!r}")

    recognized = []
    for image in images:
        value = _ocr().classification(_image_bytes(image))
        recognized.append(re.sub(r"\D", "", value))

    positions = [
        index
        for index, value in enumerate(recognized, start=1)
        if value == expected
    ]
    if not positions:
        raise RuntimeError(
            f"captcha OCR found no match for {expected}; recognized={recognized}"
        )

    print(f"Captcha target {expected}; recognized={recognized}; selected={positions}")
    return positions


def _solve_numeric_captcha_robust(target: str, images: Sequence[str]) -> list[int]:
    expected = re.sub(r'\D', '', target)
    recognized: list[list[str]] = []
    for image in images:
        source = Image.open(io.BytesIO(_image_bytes(image))).convert('RGB')
        gray = ImageOps.autocontrast(source.convert('L'))
        variants = [source, source.resize((source.width * 3, source.height * 3)), gray]
        variants.extend(gray.point(lambda value, level=level: 255 if value > level else 0)
                        for level in (80, 120, 160, 200))
        recognized.append([re.sub(r'\D', '', _ocr().classification(item))
                           for item in variants])
    positions = []
    for index, values in enumerate(recognized, 1):
        matched = any(value == expected or (
            len(value) == len(expected) - 1 and _edit_distance(value, expected) == 1
        ) for value in values)
        if matched:
            positions.append(index)
    if not positions:
        raise RuntimeError(f'captcha OCR found no match for {expected}; recognized={recognized}')
    print(f'Captcha target {expected}; recognized={recognized}; selected={positions}')
    return positions


solve_numeric_captcha = _solve_numeric_captcha_robust
