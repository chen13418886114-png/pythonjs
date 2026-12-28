"""项目默认入口，实际工作由 :mod:`task_runner` 完成。"""

from status_output import install_bilingual_output


install_bilingual_output()

from task_runner import main  # noqa: E402  安装输出包装后再加载业务模块


if __name__ == "__main__":
    raise SystemExit(main())
